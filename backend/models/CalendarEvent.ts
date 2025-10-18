import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IAcademicCalendarEvent extends Document {
  tenantId?: string
  title: string
  description?: string
  type?: string // exam, holiday, meeting, etc.
  startDate: Date
  endDate?: Date
  location?: string
  classId?: string
  subjectId?: string
  createdAt: Date
  updatedAt: Date
}

const AcademicCalendarEventSchema = new Schema<IAcademicCalendarEvent>(
  {
    tenantId: { type: String, index: true },
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String },
    classId: { type: String },
    subjectId: { type: String },
  },
  { timestamps: true },
)

export const AcademicCalendarEvent: Model<IAcademicCalendarEvent> =
  mongoose.models.AcademicCalendarEvent ||
  mongoose.model<IAcademicCalendarEvent>("AcademicCalendarEvent", AcademicCalendarEventSchema)
