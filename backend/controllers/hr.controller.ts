import type { Request, Response } from "express"
import dayjs from "dayjs"
import { Employee } from "../models/Employee"
import { LeaveRequest } from "../models/LeaveRequest"
import { Teacher } from "../models/Teacher"
import { getPagination } from "../utils/pagination"

export const HRController = {
  // GET /api/hr/overview
  overview: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string

    const [employeeCount, teacherCount, activeEmployees, activeTeachers, pendingLeaves, deptCounts] = await Promise.all(
      [
        Employee.countDocuments({ tenantId, isDeleted: false }),
        Teacher.countDocuments({ tenantId, isDeleted: false }),
        Employee.countDocuments({ tenantId, status: "active", isDeleted: false }),
        Teacher.countDocuments({ tenantId, "employmentInfo.status": "active", isDeleted: false }),
        LeaveRequest.countDocuments({ tenantId, status: "pending" }),
        Employee.aggregate([
          { $match: { tenantId, isDeleted: false } },
          { $group: { _id: "$department", count: { $sum: 1 } } },
        ]),
      ],
    )

    const headcount = employeeCount + teacherCount
    const activeHeadcount = activeEmployees + activeTeachers
    const departments = deptCounts.reduce<Record<string, number>>((acc, d: any) => {
      acc[d._id || "Unknown"] = d.count
      return acc
    }, {})

    const last30 = dayjs().subtract(30, "day").toDate()
    const newHires = await Employee.countDocuments({ tenantId, isDeleted: false, createdAt: { $gte: last30 } })

    res.json({
      headcount,
      activeHeadcount,
      employees: employeeCount,
      teachers: teacherCount,
      pendingLeaves,
      newHiresLast30: newHires,
      departments,
    })
  },

  // Employees
  listEmployees: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { search, department, status, employmentType } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { tenantId, isDeleted: false }
    if (department) filter.department = String(department)
    if (status) filter.status = String(status)
    if (employmentType) filter.employmentType = String(employmentType)
    if (search) {
      const s = String(search)
      filter.$or = [
        { firstName: new RegExp(s, "i") },
        { lastName: new RegExp(s, "i") },
        { email: new RegExp(s, "i") },
        { employeeId: new RegExp(s, "i") },
      ]
    }

    const [employees, total] = await Promise.all([
      Employee.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Employee.countDocuments(filter),
    ])

    res.json({ employees, total, page, limit })
  },

  createEmployee: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const body = req.body || {}
    const doc = {
      tenantId,
      employeeId: body.employeeId,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      department: body.department,
      position: body.position,
      employmentType: body.employmentType || "full-time",
      joinDate: body.joinDate ? new Date(body.joinDate) : undefined,
      salary: body.salary ?? 0,
      status: body.status || "active",
      address: body.address || {},
      createdBy: "system",
      lastModifiedBy: "system",
    }
    const created = await Employee.create(doc as any)
    res.status(201).json(created)
  },

  updateEmployee: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const updated = await Employee.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { ...req.body, lastModifiedBy: "system" } },
      { new: true },
    )
    if (!updated) return res.status(404).json({ error: { message: "Employee not found" } })
    res.json(updated)
  },

  deleteEmployee: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const updated = await Employee.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { isDeleted: true, status: "inactive" } },
      { new: true },
    )
    if (!updated) return res.status(404).json({ error: { message: "Employee not found" } })
    res.status(204).send()
  },

  // Leaves
  listLeaves: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { status, requesterType, requesterId } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { tenantId }
    if (status) filter.status = String(status)
    if (requesterType) filter.requesterType = String(requesterType)
    if (requesterId) filter.requesterId = String(requesterId)

    const [leaves, total] = await Promise.all([
      LeaveRequest.find(filter).skip(skip).limit(limit).sort({ appliedAt: -1 }),
      LeaveRequest.countDocuments(filter),
    ])
    res.json({ leaves, total, page, limit })
  },

  createLeave: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const body = req.body || {}
    const created = await LeaveRequest.create({
      tenantId,
      requesterType: body.requesterType || "employee",
      requesterId: body.requesterId,
      type: body.type || "casual",
      reason: body.reason,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      status: "pending",
      comments: body.comments,
    })
    res.status(201).json(created)
  },

  updateLeaveStatus: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const id = req.params.id
    const status = String(req.body?.status || "")
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ error: { message: "Invalid status" } })
    }
    const updated = await LeaveRequest.findOneAndUpdate(
      { _id: id, tenantId },
      { $set: { status, reviewedAt: new Date(), reviewedBy: "system" } },
      { new: true },
    )
    if (!updated) return res.status(404).json({ error: { message: "Leave request not found" } })
    res.json(updated)
  },
}
