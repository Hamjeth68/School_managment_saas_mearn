import type { Request, Response } from "express"
import Position from "../models/Position"
import { getPagination } from "../utils/pagination"

export const PositionController = {
  list: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { q } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { orgId: tenantId }
    if (q) filter.title = new RegExp(String(q), "i")

    const [items, total] = await Promise.all([
      Position.find(filter).skip(skip).limit(limit).sort({ title: 1 }).lean(),
      Position.countDocuments(filter),
    ])

    res.json({ items, total, page, limit })
  },

  create: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const body = req.body || {}
    const created = await Position.create({
      orgId: tenantId,
      title: body.title,
      code: body.code,
      level: body.level,
    })
    res.status(201).json(created)
  },

  update: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { id } = req.params
    const updated = await Position.findOneAndUpdate({ _id: id, orgId: tenantId }, { $set: req.body }, { new: true })
    if (!updated) return res.status(404).json({ error: { message: "Position not found" } })
    res.json(updated)
  },

  remove: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { id } = req.params
    const deleted = await Position.findOneAndDelete({ _id: id, orgId: tenantId })
    if (!deleted) return res.status(404).json({ error: { message: "Position not found" } })
    res.status(204).send()
  },
}
