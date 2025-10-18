import type { Request, Response } from "express"
import Department from "../models/Department"
import { getPagination } from "../utils/pagination"

export const DepartmentController = {
  list: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { q } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { orgId: tenantId }
    if (q) filter.name = new RegExp(String(q), "i")

    const [items, total] = await Promise.all([
      Department.find(filter).skip(skip).limit(limit).sort({ name: 1 }).lean(),
      Department.countDocuments(filter),
    ])

    res.json({ items, total, page, limit })
  },

  create: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const body = req.body || {}
    const created = await Department.create({
      orgId: tenantId,
      name: body.name,
      code: body.code,
      headEmployeeId: body.headEmployeeId,
    })
    res.status(201).json(created)
  },

  update: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { id } = req.params
    const updated = await Department.findOneAndUpdate({ _id: id, orgId: tenantId }, { $set: req.body }, { new: true })
    if (!updated) return res.status(404).json({ error: { message: "Department not found" } })
    res.json(updated)
  },

  remove: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { id } = req.params
    const deleted = await Department.findOneAndDelete({ _id: id, orgId: tenantId })
    if (!deleted) return res.status(404).json({ error: { message: "Department not found" } })
    res.status(204).send()
  },
}
