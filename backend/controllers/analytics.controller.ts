import type { Request, Response } from "express"
import { ActivityLog, SystemMetric, BusinessMetric, Event, AnalyticsAggregate, FeatureUsage, CohortAnalysis } from "../models/Analytics.js"
import { School } from "../models/School.js"
import { Subscription } from "../models/Subscription.js"
import { RevenueRecord } from "../models/Invoice.js"
import { SaasOwnerAccount, SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount } from "../models/Account.js"
import type { SessionUser } from "../middleware/auth.js"
import dayjs from "dayjs"

// Get comprehensive dashboard analytics for SaaS Owner
export async function getDashboardAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access dashboard analytics" })
    }

    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    // Get basic metrics
    const [
      totalSchools,
      activeSchools,
      totalSubscriptions,
      activeSubscriptions,
      totalRevenue,
      recentActivity,
      topFeatures
    ] = await Promise.all([
      School.countDocuments(),
      School.countDocuments({ isActive: true }),
      Subscription.countDocuments(),
      Subscription.countDocuments({ status: "active" }),
      RevenueRecord.aggregate([
        { $match: { recognizedAt: { $gte: thirtyDaysAgo } } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      ActivityLog.find({ timestamp: { $gte: sevenDaysAgo } }).limit(10).sort({ timestamp: -1 }),
      FeatureUsage.aggregate([
        { $match: { date: { $gte: thirtyDaysAgo } } },
        { $group: { _id: "$featureName", totalUsage: { $sum: "$usageCount" } } },
        { $sort: { totalUsage: -1 } },
        { $limit: 10 }
      ])
    ])

    // Get user counts
    const [adminCount, teacherCount, studentCount, parentCount] = await Promise.all([
      SchoolAdminAccount.countDocuments({ isActive: true }),
      TeacherAccount.countDocuments({ isActive: true }),
      StudentAccount.countDocuments({ isActive: true }),
      ParentAccount.countDocuments({ isActive: true })
    ])

    // Get subscription breakdown
    const subscriptionBreakdown = await Subscription.aggregate([
      { $group: { _id: "$planId", count: { $sum: 1 } } }
    ])

    // Get growth metrics
    const [newSchoolsThisMonth, newSchoolsLastMonth] = await Promise.all([
      School.countDocuments({
        createdAt: { 
          $gte: dayjs().startOf('month').toDate(),
          $lte: dayjs().endOf('month').toDate()
        }
      }),
      School.countDocuments({
        createdAt: { 
          $gte: dayjs().subtract(1, 'month').startOf('month').toDate(),
          $lte: dayjs().subtract(1, 'month').endOf('month').toDate()
        }
      })
    ])

    const growthRate = newSchoolsLastMonth > 0 ? 
      ((newSchoolsThisMonth - newSchoolsLastMonth) / newSchoolsLastMonth) * 100 : 0

    // Get system health metrics
    const systemHealth = await SystemMetric.find({
      metricName: { $in: ["cpu_usage", "memory_usage", "db_latency", "api_response_time"] },
      timestamp: { $gte: new Date(now.getTime() - 60 * 60 * 1000) } // Last hour
    }).sort({ timestamp: -1 }).limit(4)

    res.json({
      overview: {
        totalSchools,
        activeSchools,
        totalUsers: adminCount + teacherCount + studentCount + parentCount,
        activeSubscriptions,
        monthlyRevenue: totalRevenue[0]?.total || 0,
        growthRate: Math.round(growthRate * 100) / 100
      },
      userBreakdown: {
        admins: adminCount,
        teachers: teacherCount,
        students: studentCount,
        parents: parentCount
      },
      subscriptionBreakdown: subscriptionBreakdown.reduce((acc, sub) => {
        acc[sub._id] = sub.count
        return acc
      }, {}),
      topFeatures: topFeatures.map(feature => ({
        name: feature._id,
        usage: feature.totalUsage
      })),
      systemHealth: systemHealth.reduce((acc, metric) => {
        acc[metric.metricName] = {
          value: metric.value,
          timestamp: metric.timestamp
        }
        return acc
      }, {}),
      recentActivity: recentActivity.map(activity => ({
        action: activity.action,
        user: activity.userId,
        timestamp: activity.timestamp,
        resource: activity.resource
      }))
    })
  } catch (error: any) {
    console.error("Error fetching dashboard analytics:", error)
    res.status(500).json({ error: "Failed to fetch dashboard analytics" })
  }
}

// Get user engagement analytics
export async function getUserEngagementAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    const tenantId = req.query.tenantId as string
    
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const days = parseInt(req.query.days as string) || 30
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

    let filter: any = { timestamp: { $gte: startDate } }
    if (tenantId && user.role !== "saas_owner") {
      filter.tenantId = tenantId
    }

    // Daily active users
    const dailyActiveUsers = await ActivityLog.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
            userId: "$userId"
          }
        }
      },
      {
        $group: {
          _id: "$_id.date",
          activeUsers: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])

    // Feature usage trends
    const featureUsage = await FeatureUsage.aggregate([
      { 
        $match: { 
          date: { $gte: startDate },
          ...(tenantId ? { tenantId } : {})
        } 
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
            feature: "$featureName"
          },
          usage: { $sum: "$usageCount" }
        }
      },
      {
        $group: {
          _id: "$_id.date",
          features: {
            $push: {
              name: "$_id.feature",
              usage: "$usage"
            }
          }
        }
      },
      { $sort: { _id: 1 } }
    ])

    // User session duration (estimated from activity logs)
    const sessionData = await ActivityLog.aggregate([
      { $match: filter },
      {
        $group: {
          _id: { userId: "$userId", date: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } } },
          firstActivity: { $min: "$timestamp" },
          lastActivity: { $max: "$timestamp" },
          actionCount: { $sum: 1 }
        }
      },
      {
        $addFields: {
          sessionDuration: { $subtract: ["$lastActivity", "$firstActivity"] }
        }
      },
      {
        $group: {
          _id: "$_id.date",
          avgSessionDuration: { $avg: "$sessionDuration" },
          avgActionsPerSession: { $avg: "$actionCount" },
          totalSessions: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])

    // Top user actions
    const topActions = await ActivityLog.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$action",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ])

    res.json({
      dailyActiveUsers,
      featureUsage,
      sessionData,
      topActions,
      period: {
        days,
        startDate,
        endDate: new Date()
      }
    })
  } catch (error: any) {
    console.error("Error fetching user engagement analytics:", error)
    res.status(500).json({ error: "Failed to fetch user engagement analytics" })
  }
}

// Get performance analytics
export async function getPerformanceAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access performance analytics" })
    }

    const hours = parseInt(req.query.hours as string) || 24
    const startDate = new Date(Date.now() - hours * 60 * 60 * 1000)

    // API response times
    const apiMetrics = await SystemMetric.aggregate([
      {
        $match: {
          metricName: "api_response_time",
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            hour: { $dateToString: { format: "%Y-%m-%d %H:00", date: "$timestamp" } }
          },
          avgResponseTime: { $avg: "$value" },
          maxResponseTime: { $max: "$value" },
          minResponseTime: { $min: "$value" },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])

    // Error rates
    const errorRates = await ActivityLog.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate },
          statusCode: { $gte: 400 }
        }
      },
      {
        $group: {
          _id: {
            hour: { $dateToString: { format: "%Y-%m-%d %H:00", date: "$timestamp" } },
            statusCode: "$statusCode"
          },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: "$_id.hour",
          errors: {
            $push: {
              statusCode: "$_id.statusCode",
              count: "$count"
            }
          },
          totalErrors: { $sum: "$count" }
        }
      },
      { $sort: { _id: 1 } }
    ])

    // Database performance
    const dbMetrics = await SystemMetric.find({
      metricName: { $in: ["db_query_time", "db_connection_count", "db_latency"] },
      timestamp: { $gte: startDate }
    }).sort({ timestamp: -1 }).limit(100)

    // System resource usage
    const systemMetrics = await SystemMetric.find({
      metricName: { $in: ["cpu_usage", "memory_usage", "disk_usage"] },
      timestamp: { $gte: startDate }
    }).sort({ timestamp: -1 }).limit(100)

    res.json({
      apiMetrics,
      errorRates,
      databaseMetrics: dbMetrics,
      systemMetrics,
      period: {
        hours,
        startDate,
        endDate: new Date()
      }
    })
  } catch (error: any) {
    console.error("Error fetching performance analytics:", error)
    res.status(500).json({ error: "Failed to fetch performance analytics" })
  }
}

// Get cohort analysis
export async function getCohortAnalysis(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access cohort analysis" })
    }

    const period = req.query.period as string || "monthly"
    const months = parseInt(req.query.months as string) || 12

    const cohortData = await CohortAnalysis.find({
      period,
      cohortDate: {
        $gte: dayjs().subtract(months, 'month').startOf('month').toDate()
      }
    }).sort({ cohortDate: 1, periodNumber: 1 })

    // Group by cohort
    const cohorts = new Map()
    
    cohortData.forEach(data => {
      const cohortKey = data.cohortDate.toISOString().substring(0, 7) // YYYY-MM
      if (!cohorts.has(cohortKey)) {
        cohorts.set(cohortKey, {
          cohortDate: cohortKey,
          periods: []
        })
      }
      
      cohorts.get(cohortKey).periods.push({
        periodNumber: data.periodNumber,
        totalUsers: data.totalUsers,
        activeUsers: data.activeUsers,
        retainedUsers: data.retainedUsers,
        churnedUsers: data.churnedUsers,
        retentionRate: data.totalUsers > 0 ? (data.retainedUsers / data.totalUsers) * 100 : 0,
        totalRevenue: data.totalRevenue,
        activeRevenue: data.activeRevenue
      })
    })

    // Calculate retention rates matrix
    const retentionMatrix = Array.from(cohorts.values()).map(cohort => {
      const periods = cohort.periods.sort((a, b) => a.periodNumber - b.periodNumber)
      return {
        cohortDate: cohort.cohortDate,
        size: periods[0]?.totalUsers || 0,
        retentionRates: periods.map(p => p.retentionRate),
        revenueData: periods.map(p => ({ 
          total: p.totalRevenue, 
          active: p.activeRevenue 
        }))
      }
    })

    res.json({
      cohorts: retentionMatrix,
      summary: {
        averageRetentionMonth1: retentionMatrix.length > 0 ? 
          retentionMatrix.reduce((sum, c) => sum + (c.retentionRates[1] || 0), 0) / retentionMatrix.length : 0,
        averageRetentionMonth3: retentionMatrix.length > 0 ? 
          retentionMatrix.reduce((sum, c) => sum + (c.retentionRates[3] || 0), 0) / retentionMatrix.length : 0,
        averageRetentionMonth6: retentionMatrix.length > 0 ? 
          retentionMatrix.reduce((sum, c) => sum + (c.retentionRates[6] || 0), 0) / retentionMatrix.length : 0,
      }
    })
  } catch (error: any) {
    console.error("Error fetching cohort analysis:", error)
    res.status(500).json({ error: "Failed to fetch cohort analysis" })
  }
}

// Get custom analytics query
export async function getCustomAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access custom analytics" })
    }

    const { metric, dimensions, timeRange, filters } = req.body

    if (!metric) {
      return res.status(400).json({ error: "Metric is required" })
    }

    // Build aggregation pipeline based on request
    let pipeline: any[] = []
    
    // Match stage for time range and filters
    const matchStage: any = {}
    
    if (timeRange?.startDate && timeRange?.endDate) {
      matchStage.timestamp = {
        $gte: new Date(timeRange.startDate),
        $lte: new Date(timeRange.endDate)
      }
    }
    
    if (filters) {
      Object.keys(filters).forEach(key => {
        matchStage[key] = filters[key]
      })
    }
    
    if (Object.keys(matchStage).length > 0) {
      pipeline.push({ $match: matchStage })
    }

    // Group stage for dimensions and aggregation
    const groupStage: any = {
      _id: {}
    }
    
    if (dimensions && dimensions.length > 0) {
      dimensions.forEach((dim: string) => {
        if (dim === "date") {
          groupStage._id.date = { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } }
        } else if (dim === "hour") {
          groupStage._id.hour = { $dateToString: { format: "%Y-%m-%d %H:00", date: "$timestamp" } }
        } else {
          groupStage._id[dim] = `$${dim}`
        }
      })
    } else {
      groupStage._id = null
    }
    
    // Add metric calculations
    switch (metric) {
      case "count":
        groupStage.value = { $sum: 1 }
        break
      case "sum":
        groupStage.value = { $sum: "$value" }
        break
      case "avg":
        groupStage.value = { $avg: "$value" }
        break
      case "max":
        groupStage.value = { $max: "$value" }
        break
      case "min":
        groupStage.value = { $min: "$value" }
        break
      default:
        return res.status(400).json({ error: "Invalid metric" })
    }
    
    pipeline.push({ $group: groupStage })
    pipeline.push({ $sort: { "_id": 1 } })

    // Determine which collection to query based on request
    let collection = ActivityLog
    if (req.body.collection === "events") collection = Event
    else if (req.body.collection === "metrics") collection = SystemMetric
    else if (req.body.collection === "business") collection = BusinessMetric

    const results = await collection.aggregate(pipeline)

    res.json({
      metric,
      dimensions,
      timeRange,
      results,
      count: results.length
    })
  } catch (error: any) {
    console.error("Error executing custom analytics:", error)
    res.status(500).json({ error: "Failed to execute custom analytics" })
  }
}

// Log custom event
export async function logEvent(req: Request, res: Response) {
  try {
    const { eventName, properties, page, referrer } = req.body
    const user = (req as any).user as SessionUser

    if (!eventName) {
      return res.status(400).json({ error: "Event name is required" })
    }

    const event = await Event.create({
      eventName,
      tenantId: user.tenantId,
      userId: user.sub,
      properties: properties || {},
      userAgent: req.get("User-Agent"),
      ipAddress: req.ip || req.connection.remoteAddress,
      page,
      referrer,
      timestamp: new Date()
    })

    res.status(201).json({
      message: "Event logged successfully",
      eventId: event._id.toString()
    })
  } catch (error: any) {
    console.error("Error logging event:", error)
    res.status(500).json({ error: "Failed to log event" })
  }
}

// Get real-time analytics
export async function getRealTimeAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access real-time analytics" })
    }

    const minutes = parseInt(req.query.minutes as string) || 30
    const startTime = new Date(Date.now() - minutes * 60 * 1000)

    // Current active users (users with activity in last 5 minutes)
    const activeUsers = await ActivityLog.distinct("userId", {
      timestamp: { $gte: new Date(Date.now() - 5 * 60 * 1000) }
    })

    // Recent activity
    const recentActivity = await ActivityLog.find({
      timestamp: { $gte: startTime }
    }).sort({ timestamp: -1 }).limit(50)

    // Real-time metrics
    const [
      totalRequests,
      errorCount,
      averageResponseTime,
      topEndpoints
    ] = await Promise.all([
      ActivityLog.countDocuments({ timestamp: { $gte: startTime } }),
      ActivityLog.countDocuments({ 
        timestamp: { $gte: startTime },
        statusCode: { $gte: 400 }
      }),
      ActivityLog.aggregate([
        { $match: { timestamp: { $gte: startTime }, responseTime: { $exists: true } } },
        { $group: { _id: null, avg: { $avg: "$responseTime" } } }
      ]),
      ActivityLog.aggregate([
        { $match: { timestamp: { $gte: startTime } } },
        { $group: { _id: "$endpoint", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ])
    ])

    res.json({
      activeUsers: activeUsers.length,
      totalRequests,
      errorCount,
      errorRate: totalRequests > 0 ? (errorCount / totalRequests) * 100 : 0,
      averageResponseTime: averageResponseTime[0]?.avg || 0,
      topEndpoints,
      recentActivity: recentActivity.map(activity => ({
        action: activity.action,
        endpoint: activity.endpoint,
        statusCode: activity.statusCode,
        responseTime: activity.responseTime,
        timestamp: activity.timestamp,
        userAgent: activity.userAgent
      })),
      timestamp: new Date(),
      period: `${minutes} minutes`
    })
  } catch (error: any) {
    console.error("Error fetching real-time analytics:", error)
    res.status(500).json({ error: "Failed to fetch real-time analytics" })
  }
}