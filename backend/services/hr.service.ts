import "../../backend/src/config/database" // ensure connection if used standalone
import { type FilterQuery, Types } from "mongoose"
import Employee from "../models/Employee"
import LeaveRequest from "../models/LeaveRequest"
import { LRUCache } from "../utils/cache"
import { computeETag } from "../utils/etag"

const listCache = new LRUCache<string, { etag: string; data: any }>(300, 30_000)
const statsCache = new LRUCache<string, { etag: string; data: any }>(100, 60_000)

function orgFrom(headers?: Headers | Record<string, string | undefined>): string | undefined {
  const get = (k: string) =>
    headers instanceof Headers ? (headers.get(k) ?? undefined) : (headers?.[k] as string | undefined)
  return get("x-org-id") || get("x-tenant-id") || undefined
}

export async function listEmployees(params: {
  headers?: Headers | Record<string, string | undefined>
  q?: string
  departmentId?: string
  positionId?: string
  status?: string
  page?: number
  limit?: number
  sort?: string
}) {
  const { headers, q, departmentId, positionId, status, page = 1, limit = 20, sort = "-updatedAt" } = params
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = {}
  if (orgId) filter.orgId = orgId
  if (departmentId) filter.departmentId = new Types.ObjectId(departmentId)
  if (positionId) filter.positionId = new Types.ObjectId(positionId)
  if (status) filter.status = status

  if (q) {
    filter.$or = [
      { firstName: new RegExp(q, "i") },
      { lastName: new RegExp(q, "i") },
      { email: new RegExp(q, "i") },
      { phone: new RegExp(q, "i") },
    ]
  }

  const key = JSON.stringify({ orgId, q, departmentId, positionId, status, page, limit, sort })
  const cached = listCache.get(key)
  if (cached) return { etag: cached.etag, ...cached.data }

  const [items, total] = await Promise.all([
    Employee.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()
      .select({
        firstName: 1,
        lastName: 1,
        email: 1,
        phone: 1,
        employmentType: 1,
        status: 1,
        departmentId: 1,
        positionId: 1,
        updatedAt: 1,
      }),
    Employee.countDocuments(filter),
  ])

  const data = {
    items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  }
  const etag = computeETag({ total, page, limit, sort })
  listCache.set(key, { etag, data })
  return { etag, ...data }
}

export async function getEmployee(id: string, headers?: Headers | Record<string, string | undefined>) {
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = { _id: new Types.ObjectId(id) }
  if (orgId) filter.orgId = orgId
  const doc = await Employee.findOne(filter).lean()
  return doc
}

export async function createEmployee(payload: any) {
  const doc = await Employee.create(payload)
  return doc.toObject()
}

export async function updateEmployee(id: string, payload: any, headers?: Headers | Record<string, string | undefined>) {
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = { _id: new Types.ObjectId(id) }
  if (orgId) filter.orgId = orgId
  const doc = await Employee.findOneAndUpdate(filter, payload, { new: true, runValidators: true }).lean()
  return doc
}

export async function archiveEmployee(id: string, headers?: Headers | Record<string, string | undefined>) {
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = { _id: new Types.ObjectId(id) }
  if (orgId) filter.orgId = orgId
  const doc = await Employee.findOneAndUpdate(filter, { status: "inactive" }, { new: true }).lean()
  return doc
}

export async function listLeaves(params: {
  headers?: Headers | Record<string, string | undefined>
  employeeId?: string
  status?: string
  type?: string
  from?: Date
  to?: Date
  page?: number
  limit?: number
  sort?: string
}) {
  const { headers, employeeId, status, type, from, to, page = 1, limit = 20, sort = "-startDate" } = params
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = {}
  if (orgId) filter.orgId = orgId
  if (employeeId) filter.employeeId = new Types.ObjectId(employeeId)
  if (status) filter.status = status
  if (type) filter.type = type
  if (from || to) {
    filter.startDate = {}
    if (from) (filter.startDate as any).$gte = from
    if (to) (filter.startDate as any).$lte = to
  }

  const [items, total] = await Promise.all([
    LeaveRequest.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    LeaveRequest.countDocuments(filter),
  ])

  return { items, page, limit, total, totalPages: Math.ceil(total / limit) }
}

export async function requestLeave(payload: any) {
  const doc = await LeaveRequest.create(payload)
  return doc.toObject()
}

export async function actOnLeave(
  id: string,
  approverId: string,
  action: "approve" | "reject",
  headers?: Headers | Record<string, string | undefined>,
) {
  const orgId = orgFrom(headers)
  const filter: FilterQuery<any> = { _id: new Types.ObjectId(id) }
  if (orgId) filter.orgId = orgId
  const update =
    action === "approve"
      ? { status: "approved", approverId: new Types.ObjectId(approverId), decidedAt: new Date() }
      : { status: "rejected", approverId: new Types.ObjectId(approverId), decidedAt: new Date() }
  const doc = await LeaveRequest.findOneAndUpdate(filter, update, { new: true }).lean()
  return doc
}

export async function hrStats(headers?: Headers | Record<string, string | undefined>) {
  const orgId = orgFrom(headers)
  const key = `stats:${orgId || "all"}`
  const cached = statsCache.get(key)
  if (cached) return { etag: cached.etag, ...cached.data }

  const match: any = {}
  if (orgId) match.orgId = orgId

  const [byStatus, byDept, leaveSummary, totalEmployees] = await Promise.all([
    Employee.aggregate([{ $match: match }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
    Employee.aggregate([{ $match: match }, { $group: { _id: "$departmentId", count: { $sum: 1 } } }]),
    LeaveRequest.aggregate([{ $match: match }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
    Employee.countDocuments(match),
  ])

  const data = { byStatus, byDept, leaveSummary, totalEmployees }
  const etag = computeETag({ totalEmployees, leaveSummaryLen: leaveSummary.length })
  statsCache.set(key, { etag, data })
  return { etag, ...data }
}
