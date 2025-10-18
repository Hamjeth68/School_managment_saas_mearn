import { Schema, model } from "mongoose"

// User activity tracking
const ActivityLogSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    userRole: { type: String, enum: ["saas_owner", "school_admin", "teacher", "student", "parent", "anonymous"], required: true },
    
    // Activity details
    action: { type: String, required: true },
    resource: String, // e.g., "student", "teacher", "invoice"
    resourceId: String,
    
    // Request details
    method: { type: String, enum: ["GET", "POST", "PUT", "DELETE", "PATCH"] },
    endpoint: String,
    userAgent: String,
    ipAddress: String,
    
    // Response details
    statusCode: Number,
    responseTime: Number, // in milliseconds
    
    // Additional context
    metadata: { type: Map, of: String },
    errorMessage: String,
    
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false } // We're using custom timestamp field
)

// System metrics for monitoring
const SystemMetricSchema = new Schema(
  {
    metricName: { type: String, required: true, index: true },
    metricType: { type: String, enum: ["counter", "gauge", "histogram"], required: true },
    value: { type: Number, required: true },
    unit: String,
    
    // Dimensions for grouping
    dimensions: { type: Map, of: String },
    
    // Time series data
    timestamp: { type: Date, default: Date.now, index: true },
    
    // Aggregation periods
    period: { type: String, enum: ["minute", "hour", "day", "week", "month"], default: "minute" },
  },
  { timestamps: false }
)

// Business metrics for SaaS analytics
const BusinessMetricSchema = new Schema(
  {
    metricName: { type: String, required: true, index: true },
    value: { type: Number, required: true },
    currency: String,
    
    // Time period
    date: { type: Date, required: true, index: true },
    period: { type: String, enum: ["daily", "weekly", "monthly", "quarterly", "yearly"], required: true },
    
    // Dimensions
    tenantId: String,
    planId: String,
    cohort: String,
    
    // Additional context
    metadata: { type: Map, of: String },
  },
  { timestamps: true }
)

// Event tracking for user engagement
const EventSchema = new Schema(
  {
    eventName: { type: String, required: true, index: true },
    tenantId: { type: String, required: true, index: true },
    userId: { type: String, index: true },
    sessionId: String,
    
    // Event properties
    properties: { type: Map, of: Schema.Types.Mixed },
    
    // Device/browser info
    userAgent: String,
    ipAddress: String,
    country: String,
    city: String,
    
    // Timing
    timestamp: { type: Date, default: Date.now, index: true },
    
    // Event context
    page: String,
    referrer: String,
    campaign: String,
  },
  { timestamps: false }
)

// Aggregated analytics data
const AnalyticsAggregateSchema = new Schema(
  {
    aggregateType: { type: String, required: true, index: true }, // e.g., "daily_active_users", "monthly_revenue"
    date: { type: Date, required: true, index: true },
    period: { type: String, enum: ["hour", "day", "week", "month", "quarter", "year"], required: true },
    
    // Aggregated values
    count: { type: Number, default: 0 },
    sum: { type: Number, default: 0 },
    average: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    
    // Dimensions
    tenantId: String,
    planId: String,
    userRole: String,
    
    // Breakdown data
    breakdown: { type: Map, of: Number },
    
    // Metadata
    metadata: { type: Map, of: Schema.Types.Mixed },
  },
  { timestamps: true }
)

// Feature usage tracking
const FeatureUsageSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    featureName: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    userRole: { type: String, enum: ["school_admin", "teacher", "student", "parent"] },
    
    // Usage details
    usageCount: { type: Number, default: 1 },
    firstUsedAt: { type: Date, default: Date.now },
    lastUsedAt: { type: Date, default: Date.now },
    
    // Feature-specific data
    featureData: { type: Map, of: Schema.Types.Mixed },
    
    // Time tracking
    date: { type: Date, required: true, index: true },
  },
  { timestamps: true }
)

// Cohort analysis data
const CohortAnalysisSchema = new Schema(
  {
    cohortDate: { type: Date, required: true, index: true }, // When they signed up
    period: { type: String, enum: ["monthly", "weekly"], required: true },
    
    // Cohort metrics
    totalUsers: { type: Number, required: true },
    activeUsers: { type: Number, required: true },
    retainedUsers: { type: Number, required: true },
    churnedUsers: { type: Number, required: true },
    
    // Revenue metrics
    totalRevenue: { type: Number, default: 0 },
    activeRevenue: { type: Number, default: 0 },
    
    // Period tracking
    periodNumber: { type: Number, required: true }, // 0 = signup period, 1 = first retention period, etc.
    analysisDate: { type: Date, required: true, index: true },
    
    // Breakdown by plan
    planBreakdown: { type: Map, of: Number },
    
    metadata: { type: Map, of: Schema.Types.Mixed },
  },
  { timestamps: true }
)

// Indexes for performance
ActivityLogSchema.index({ tenantId: 1, timestamp: -1 })
ActivityLogSchema.index({ userId: 1, timestamp: -1 })
ActivityLogSchema.index({ action: 1, timestamp: -1 })

SystemMetricSchema.index({ metricName: 1, timestamp: -1 })
SystemMetricSchema.index({ timestamp: -1 })

BusinessMetricSchema.index({ metricName: 1, date: -1 })
BusinessMetricSchema.index({ date: -1, period: 1 })

EventSchema.index({ eventName: 1, timestamp: -1 })
EventSchema.index({ tenantId: 1, eventName: 1, timestamp: -1 })
EventSchema.index({ userId: 1, timestamp: -1 })

AnalyticsAggregateSchema.index({ aggregateType: 1, date: -1 })
AnalyticsAggregateSchema.index({ tenantId: 1, aggregateType: 1, date: -1 })

FeatureUsageSchema.index({ tenantId: 1, featureName: 1, date: -1 })
FeatureUsageSchema.index({ userId: 1, featureName: 1 })

CohortAnalysisSchema.index({ cohortDate: 1, period: 1, periodNumber: 1 })
CohortAnalysisSchema.index({ analysisDate: -1 })

export const ActivityLog = model("ActivityLog", ActivityLogSchema)
export const SystemMetric = model("SystemMetric", SystemMetricSchema)
export const BusinessMetric = model("BusinessMetric", BusinessMetricSchema)
export const Event = model("Event", EventSchema)
export const AnalyticsAggregate = model("AnalyticsAggregate", AnalyticsAggregateSchema)
export const FeatureUsage = model("FeatureUsage", FeatureUsageSchema)
export const CohortAnalysis = model("CohortAnalysis", CohortAnalysisSchema)