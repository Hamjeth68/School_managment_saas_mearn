import { Schema, model } from "mongoose"

const SubscriptionPlanSchema = new Schema(
  {
    planId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true }, // Price in cents
    currency: { type: String, default: "USD" },
    interval: { type: String, enum: ["month", "year"], default: "month" },
    maxStudents: { type: Number, required: true },
    maxTeachers: { type: Number, required: true },
    features: [String],
    isActive: { type: Boolean, default: true },
    stripeProductId: String,
    stripePriceId: String,
  },
  { timestamps: true }
)

const SubscriptionSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    planId: { type: String, required: true },
    status: { 
      type: String, 
      enum: ["trialing", "active", "past_due", "canceled", "unpaid", "incomplete", "incomplete_expired"], 
      default: "trialing" 
    },
    currentPeriodStart: { type: Date, required: true },
    currentPeriodEnd: { type: Date, required: true },
    trialStart: Date,
    trialEnd: Date,
    canceledAt: Date,
    cancelAtPeriodEnd: { type: Boolean, default: false },
    
    // Stripe integration
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    stripeInvoiceId: String,
    
    // Usage tracking
    currentStudents: { type: Number, default: 0 },
    currentTeachers: { type: Number, default: 0 },
    
    // Billing details
    billingEmail: { type: String, required: true },
    billingAddress: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      postal_code: String,
      country: String,
    },
    
    // Metadata
    metadata: { type: Map, of: String },
    createdBy: String, // SaaS Owner ID
    lastModifiedBy: String,
  },
  { timestamps: true }
)

const UsageRecordSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription", required: true },
    recordType: { type: String, enum: ["students", "teachers", "storage", "api_calls"], required: true },
    quantity: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now },
    billingPeriodStart: Date,
    billingPeriodEnd: Date,
    metadata: { type: Map, of: String },
  },
  { timestamps: true }
)

SubscriptionSchema.index({ tenantId: 1, status: 1 })
SubscriptionSchema.index({ stripeCustomerId: 1 })
SubscriptionSchema.index({ stripeSubscriptionId: 1 })
UsageRecordSchema.index({ tenantId: 1, recordType: 1, timestamp: -1 })

export const SubscriptionPlan = model("SubscriptionPlan", SubscriptionPlanSchema)
export const Subscription = model("Subscription", SubscriptionSchema)
export const UsageRecord = model("UsageRecord", UsageRecordSchema)