import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IQRSession extends Document {
  tenantId: string
  classId: string
  token: string
  expiresAt: Date // TTL
  createdBy: string
  createdAt: Date
}

const QRSessionSchema = new Schema<IQRSession>(
  {
    tenantId: { type: String, required: true, index: true },
    classId: { type: String, required: true, index: true },
    token: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true },
    createdBy: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

// TTL index so sessions auto-clean
QRSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const QRSession: Model<IQRSession> =
  mongoose.models.QRSession || mongoose.model<IQRSession>("QRSession", QRSessionSchema)
