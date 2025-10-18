import mongoose, { Schema, model } from "mongoose"

const InvoiceLineItemSchema = new Schema(
  {
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitAmount: { type: Number, required: true }, // Amount in cents
    totalAmount: { type: Number, required: true }, // Amount in cents
    periodStart: Date,
    periodEnd: Date,
    metadata: { type: Map, of: String },
  },
  { _id: false }
)

const InvoiceSchema = new Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    tenantId: { type: String, required: true, index: true },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription", required: true },
    
    // Invoice details
    status: { 
      type: String, 
      enum: ["draft", "open", "paid", "void", "uncollectible"], 
      default: "draft" 
    },
    
    // Amounts (in cents)
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    amountPaid: { type: Number, default: 0 },
    amountDue: { type: Number, required: true },
    
    currency: { type: String, default: "USD" },
    
    // Line items
    lineItems: [InvoiceLineItemSchema],
    
    // Dates
    issueDate: { type: Date, required: true },
    dueDate: { type: Date, required: true },
    paidAt: Date,
    voidedAt: Date,
    
    // Billing details
    billingAddress: {
      name: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      postal_code: String,
      country: String,
    },
    
    // Payment details
    paymentMethod: String,
    paymentIntentId: String,
    
    // Stripe integration
    stripeInvoiceId: String,
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    
    // Metadata
    description: String,
    memo: String,
    metadata: { type: Map, of: String },
    
    // Audit fields
    createdBy: String,
    lastModifiedBy: String,
  },
  { timestamps: true }
)

const PaymentSchema = new Schema(
  {
    paymentId: { type: String, required: true, unique: true },
    tenantId: { type: String, required: true, index: true },
    invoiceId: { type: Schema.Types.ObjectId, ref: "Invoice", required: true },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription" },
    
    // Payment details
    amount: { type: Number, required: true }, // Amount in cents
    currency: { type: String, default: "USD" },
    status: { 
      type: String, 
      enum: ["pending", "succeeded", "failed", "canceled", "refunded"], 
      default: "pending" 
    },
    
    // Payment method details
    paymentMethod: {
      type: { type: String, enum: ["card", "bank_transfer", "ach", "wire"], required: true },
      last4: String,
      brand: String,
      country: String,
    },
    
    // Dates
    paidAt: Date,
    failedAt: Date,
    refundedAt: Date,
    
    // Stripe integration
    stripePaymentIntentId: String,
    stripeChargeId: String,
    
    // Metadata
    description: String,
    failureReason: String,
    metadata: { type: Map, of: String },
    
    // Audit fields
    createdBy: String,
  },
  { timestamps: true }
)

// Revenue tracking for analytics
const RevenueRecordSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription" },
    invoiceId: { type: Schema.Types.ObjectId, ref: "Invoice" },
    
    // Revenue details
    amount: { type: Number, required: true }, // Amount in cents
    currency: { type: String, default: "USD" },
    type: { type: String, enum: ["subscription", "one_time", "usage", "discount", "refund"], required: true },
    
    // Time tracking
    recognizedAt: { type: Date, required: true },
    periodStart: Date,
    periodEnd: Date,
    
    // Classification
    category: { type: String, enum: ["mrr", "arr", "new_business", "expansion", "contraction", "churn"] },
    planId: String,
    
    // Metadata
    description: String,
    metadata: { type: Map, of: String },
  },
  { timestamps: true }
)

// Indexes for better query performance
InvoiceSchema.index({ tenantId: 1, status: 1 })
InvoiceSchema.index({ stripeInvoiceId: 1 })
InvoiceSchema.index({ issueDate: -1 })

PaymentSchema.index({ tenantId: 1, status: 1 })
PaymentSchema.index({ stripePaymentIntentId: 1 })
PaymentSchema.index({ paidAt: -1 })

RevenueRecordSchema.index({ tenantId: 1, type: 1, recognizedAt: -1 })
RevenueRecordSchema.index({ recognizedAt: -1 })
RevenueRecordSchema.index({ category: 1, recognizedAt: -1 })

export const Invoice = model("Invoice", InvoiceSchema)
export const Payment = mongoose.models.Payment || model("Payment", PaymentSchema)
export const RevenueRecord = model("RevenueRecord", RevenueRecordSchema)