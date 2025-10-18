import type { Request, Response } from "express"
import { StripeService } from "../services/stripe.service.js"
import { Subscription, SubscriptionPlan, UsageRecord } from "../models/Subscription.js"
import { Invoice, Payment, RevenueRecord } from "../models/Invoice.js"
import { School } from "../models/School.js"
import type { SessionUser } from "../middleware/auth.js"
import { ENV } from "../config/env.js"
import Stripe from "stripe"

const stripe = new Stripe(ENV.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
})

// Get all subscription plans
export async function getSubscriptionPlans(req: Request, res: Response) {
  try {
    const plans = await SubscriptionPlan.find({ isActive: true })
      .sort({ price: 1 })
      .exec()

    res.json({
      plans: plans.map(plan => ({
        id: plan._id.toString(),
        planId: plan.planId,
        name: plan.name,
        description: plan.description,
        price: plan.price,
        currency: plan.currency,
        interval: plan.interval,
        maxStudents: plan.maxStudents,
        maxTeachers: plan.maxTeachers,
        features: plan.features,
      }))
    })
  } catch (error: any) {
    console.error("Error fetching subscription plans:", error)
    res.status(500).json({ error: "Failed to fetch subscription plans" })
  }
}

// Create a new subscription plan (SaaS Owner only)
export async function createSubscriptionPlan(req: Request, res: Response) {
  try {
    const {
      planId,
      name,
      description,
      price,
      currency = "USD",
      interval = "month",
      maxStudents,
      maxTeachers,
      features = []
    } = req.body

    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can create subscription plans" })
    }

    // Check if plan already exists
    const existingPlan = await SubscriptionPlan.findOne({ planId })
    if (existingPlan) {
      return res.status(409).json({ error: "Plan with this ID already exists" })
    }

    // Create plan in database first
    const plan = await SubscriptionPlan.create({
      planId,
      name,
      description,
      price,
      currency,
      interval,
      maxStudents,
      maxTeachers,
      features,
      isActive: true,
    })

    // Create in Stripe
    try {
      const stripeResult = await StripeService.createSubscriptionPlan(plan.toJSON())
      
      res.status(201).json({
        message: "Subscription plan created successfully",
        plan: {
          id: plan._id.toString(),
          planId: plan.planId,
          name: plan.name,
          description: plan.description,
          price: plan.price,
          currency: plan.currency,
          interval: plan.interval,
          maxStudents: plan.maxStudents,
          maxTeachers: plan.maxTeachers,
          features: plan.features,
          stripeProductId: stripeResult.product.id,
          stripePriceId: stripeResult.price.id,
        }
      })
    } catch (stripeError: any) {
      // Rollback database creation if Stripe fails
      await SubscriptionPlan.findByIdAndDelete(plan._id)
      throw stripeError
    }
  } catch (error: any) {
    console.error("Error creating subscription plan:", error)
    res.status(500).json({ error: "Failed to create subscription plan" })
  }
}

// Get subscription for a tenant
export async function getSubscription(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const user = (req as any).user as SessionUser
    
    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const subscription = await Subscription.findOne({ tenantId })
      .populate("schoolId")
      .exec()

    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found" })
    }

    const plan = await SubscriptionPlan.findOne({ planId: subscription.planId })

    res.json({
      subscription: {
        id: subscription._id.toString(),
        tenantId: subscription.tenantId,
        planId: subscription.planId,
        status: subscription.status,
        currentPeriodStart: subscription.currentPeriodStart,
        currentPeriodEnd: subscription.currentPeriodEnd,
        trialStart: subscription.trialStart,
        trialEnd: subscription.trialEnd,
        canceledAt: subscription.canceledAt,
        cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
        currentStudents: subscription.currentStudents,
        currentTeachers: subscription.currentTeachers,
        billingEmail: subscription.billingEmail,
        billingAddress: subscription.billingAddress,
        createdAt: subscription.createdAt,
      },
      plan: plan ? {
        name: plan.name,
        description: plan.description,
        price: plan.price,
        currency: plan.currency,
        interval: plan.interval,
        maxStudents: plan.maxStudents,
        maxTeachers: plan.maxTeachers,
        features: plan.features,
      } : null
    })
  } catch (error: any) {
    console.error("Error fetching subscription:", error)
    res.status(500).json({ error: "Failed to fetch subscription" })
  }
}

// Create subscription for a school
export async function createSubscription(req: Request, res: Response) {
  try {
    const { tenantId, planId, billingEmail, paymentMethodId } = req.body
    const user = (req as any).user as SessionUser

    // Only SaaS owners can create subscriptions
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can create subscriptions" })
    }

    // Check if school exists
    const school = await School.findOne({ tenantId })
    if (!school) {
      return res.status(404).json({ error: "School not found" })
    }

    // Check if subscription already exists
    const existingSubscription = await Subscription.findOne({ tenantId })
    if (existingSubscription) {
      return res.status(409).json({ error: "Subscription already exists for this tenant" })
    }

    // Get plan details
    const plan = await SubscriptionPlan.findOne({ planId })
    if (!plan) {
      return res.status(404).json({ error: "Subscription plan not found" })
    }

    // Create customer in Stripe
    const customer = await StripeService.createCustomer(school, billingEmail)

    // Attach payment method to customer
    if (paymentMethodId) {
      await stripe.paymentMethods.attach(paymentMethodId, {
        customer: customer.id,
      })

      // Set as default payment method
      await stripe.customers.update(customer.id, {
        invoice_settings: {
          default_payment_method: paymentMethodId,
        },
      })
    }

    // Create subscription in Stripe
    const stripeSubscription = await StripeService.createSubscription(
      customer.id,
      plan.stripePriceId!,
      tenantId,
      { schoolId: school._id.toString(), planId }
    )

    // Create subscription in database
    const subscription = await Subscription.create({
      tenantId,
      schoolId: school._id,
      planId,
      status: stripeSubscription.status,
      currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
      currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
      trialStart: stripeSubscription.trial_start ? new Date(stripeSubscription.trial_start * 1000) : undefined,
      trialEnd: stripeSubscription.trial_end ? new Date(stripeSubscription.trial_end * 1000) : undefined,
      stripeCustomerId: customer.id,
      stripeSubscriptionId: stripeSubscription.id,
      billingEmail,
      createdBy: user.sub,
    })

    res.status(201).json({
      message: "Subscription created successfully",
      subscription: {
        id: subscription._id.toString(),
        tenantId: subscription.tenantId,
        planId: subscription.planId,
        status: subscription.status,
        currentPeriodStart: subscription.currentPeriodStart,
        currentPeriodEnd: subscription.currentPeriodEnd,
        trialEnd: subscription.trialEnd,
        billingEmail: subscription.billingEmail,
      },
      clientSecret: stripeSubscription.latest_invoice ? 
        (stripeSubscription.latest_invoice as any).payment_intent?.client_secret : null
    })
  } catch (error: any) {
    console.error("Error creating subscription:", error)
    res.status(500).json({ error: "Failed to create subscription" })
  }
}

// Update subscription (change plan, cancel, etc.)
export async function updateSubscription(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const { action, planId, cancelAtPeriodEnd } = req.body
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const subscription = await Subscription.findOne({ tenantId })
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found" })
    }

    let result: any
    let updateData: any = { lastModifiedBy: user.sub }

    switch (action) {
      case "change_plan":
        if (!planId) {
          return res.status(400).json({ error: "Plan ID is required for plan change" })
        }

        const newPlan = await SubscriptionPlan.findOne({ planId })
        if (!newPlan) {
          return res.status(404).json({ error: "New plan not found" })
        }

        // Update in Stripe
        const stripeSubscription = await stripe.subscriptions.retrieve(subscription.stripeSubscriptionId!)
        await stripe.subscriptions.update(subscription.stripeSubscriptionId!, {
          items: [{
            id: stripeSubscription.items.data[0].id,
            price: newPlan.stripePriceId!,
          }],
          proration_behavior: "create_prorations",
        })

        updateData.planId = planId
        result = { message: "Plan changed successfully", newPlan: planId }
        break

      case "cancel":
        const cancelImmediate = cancelAtPeriodEnd === false
        
        // Cancel in Stripe
        await StripeService.cancelSubscription(subscription.stripeSubscriptionId!, !cancelImmediate)

        if (cancelImmediate) {
          updateData.status = "canceled"
          updateData.canceledAt = new Date()
        } else {
          updateData.cancelAtPeriodEnd = true
        }
        
        result = { message: cancelImmediate ? "Subscription canceled immediately" : "Subscription will cancel at period end" }
        break

      case "reactivate":
        // Reactivate canceled subscription
        await stripe.subscriptions.update(subscription.stripeSubscriptionId!, {
          cancel_at_period_end: false,
        })

        updateData.cancelAtPeriodEnd = false
        updateData.canceledAt = null
        result = { message: "Subscription reactivated successfully" }
        break

      default:
        return res.status(400).json({ error: "Invalid action" })
    }

    // Update in database
    const updatedSubscription = await Subscription.findByIdAndUpdate(
      subscription._id,
      { $set: updateData },
      { new: true }
    )

    res.json({
      ...result,
      subscription: {
        id: updatedSubscription!._id.toString(),
        tenantId: updatedSubscription!.tenantId,
        planId: updatedSubscription!.planId,
        status: updatedSubscription!.status,
        cancelAtPeriodEnd: updatedSubscription!.cancelAtPeriodEnd,
        canceledAt: updatedSubscription!.canceledAt,
      }
    })
  } catch (error: any) {
    console.error("Error updating subscription:", error)
    res.status(500).json({ error: "Failed to update subscription" })
  }
}

// Get invoices for a tenant
export async function getInvoices(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
    const status = req.query.status as string
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const filter: any = { tenantId }
    if (status) {
      filter.status = status
    }

    const skip = (page - 1) * limit

    const [invoices, total] = await Promise.all([
      Invoice.find(filter)
        .sort({ issueDate: -1 })
        .skip(skip)
        .limit(limit)
        .populate("subscriptionId")
        .exec(),
      Invoice.countDocuments(filter)
    ])

    const totalPages = Math.ceil(total / limit)

    res.json({
      invoices: invoices.map(invoice => ({
        id: invoice._id.toString(),
        invoiceNumber: invoice.invoiceNumber,
        status: invoice.status,
        subtotal: invoice.subtotal,
        tax: invoice.tax,
        total: invoice.total,
        amountPaid: invoice.amountPaid,
        amountDue: invoice.amountDue,
        currency: invoice.currency,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        paidAt: invoice.paidAt,
        description: invoice.description,
        lineItems: invoice.lineItems,
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      }
    })
  } catch (error: any) {
    console.error("Error fetching invoices:", error)
    res.status(500).json({ error: "Failed to fetch invoices" })
  }
}

// Get payments for a tenant
export async function getPayments(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const skip = (page - 1) * limit

    const [payments, total] = await Promise.all([
      Payment.find({ tenantId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("invoiceId")
        .exec(),
      Payment.countDocuments({ tenantId })
    ])

    const totalPages = Math.ceil(total / limit)

    res.json({
      payments: payments.map(payment => ({
        id: payment._id.toString(),
        paymentId: payment.paymentId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        paymentMethod: payment.paymentMethod,
        paidAt: payment.paidAt,
        failedAt: payment.failedAt,
        failureReason: payment.failureReason,
        description: payment.description,
        createdAt: payment.createdAt,
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      }
    })
  } catch (error: any) {
    console.error("Error fetching payments:", error)
    res.status(500).json({ error: "Failed to fetch payments" })
  }
}

// Handle Stripe webhook
export async function handleStripeWebhook(req: Request, res: Response) {
  try {
    const sig = req.headers["stripe-signature"] as string
    const endpointSecret = ENV.STRIPE_WEBHOOK_SECRET

    if (!endpointSecret) {
      return res.status(400).json({ error: "Webhook secret not configured" })
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret)
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message)
      return res.status(400).json({ error: "Webhook signature verification failed" })
    }

    // Handle the event
    await StripeService.handleWebhook(event)

    res.json({ received: true })
  } catch (error: any) {
    console.error("Error handling webhook:", error)
    res.status(500).json({ error: "Webhook handler failed" })
  }
}

// Create billing portal session
export async function createBillingPortalSession(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const { returnUrl } = req.body
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const subscription = await Subscription.findOne({ tenantId })
    if (!subscription || !subscription.stripeCustomerId) {
      return res.status(404).json({ error: "Subscription or customer not found" })
    }

    const session = await StripeService.createBillingPortalSession(
      subscription.stripeCustomerId,
      returnUrl || `${ENV.FRONTEND_URL}/billing`
    )

    res.json({
      url: session.url
    })
  } catch (error: any) {
    console.error("Error creating billing portal session:", error)
    res.status(500).json({ error: "Failed to create billing portal session" })
  }
}

// Get usage records for a tenant
export async function getUsageRecords(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const recordType = req.query.type as string
    const startDate = req.query.startDate ? new Date(req.query.startDate as string) : undefined
    const endDate = req.query.endDate ? new Date(req.query.endDate as string) : undefined
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const filter: any = { tenantId }
    if (recordType) filter.recordType = recordType
    if (startDate || endDate) {
      filter.timestamp = {}
      if (startDate) filter.timestamp.$gte = startDate
      if (endDate) filter.timestamp.$lte = endDate
    }

    const usageRecords = await UsageRecord.find(filter)
      .sort({ timestamp: -1 })
      .limit(100)
      .exec()

    res.json({
      usage: usageRecords.map(record => ({
        id: record._id.toString(),
        recordType: record.recordType,
        quantity: record.quantity,
        timestamp: record.timestamp,
        billingPeriodStart: record.billingPeriodStart,
        billingPeriodEnd: record.billingPeriodEnd,
        metadata: record.metadata,
      }))
    })
  } catch (error: any) {
    console.error("Error fetching usage records:", error)
    res.status(500).json({ error: "Failed to fetch usage records" })
  }
}

// Get revenue analytics (SaaS Owner only)
export async function getRevenueAnalytics(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access revenue analytics" })
    }

    const period = req.query.period as string || "month"
    const months = parseInt(req.query.months as string) || 12

    // Get revenue records
    const revenueRecords = await RevenueRecord.find({
      recognizedAt: {
        $gte: new Date(Date.now() - months * 30 * 24 * 60 * 60 * 1000)
      }
    }).sort({ recognizedAt: -1 }).exec()

    // Aggregate by month
    const monthlyRevenue = new Map()
    
    revenueRecords.forEach(record => {
      const month = record.recognizedAt.toISOString().substring(0, 7) // YYYY-MM
      if (!monthlyRevenue.has(month)) {
        monthlyRevenue.set(month, {
          month,
          total: 0,
          subscription: 0,
          one_time: 0,
          refunds: 0,
        })
      }
      
      const data = monthlyRevenue.get(month)
      data.total += record.amount
      data[record.type] = (data[record.type] || 0) + record.amount
    })

    // Convert to array and sort
    const analytics = Array.from(monthlyRevenue.values())
      .sort((a, b) => a.month.localeCompare(b.month))

    // Calculate MRR and ARR
    const currentMRR = analytics[analytics.length - 1]?.subscription || 0
    const arr = currentMRR * 12

    res.json({
      mrr: currentMRR,
      arr: arr,
      analytics: analytics,
      summary: {
        totalRevenue: revenueRecords.reduce((sum, record) => sum + record.amount, 0),
        totalRefunds: revenueRecords.filter(r => r.type === "refund").reduce((sum, record) => sum + record.amount, 0),
        averageMonthlyRevenue: analytics.length > 0 ? analytics.reduce((sum, data) => sum + data.total, 0) / analytics.length : 0,
      }
    })
  } catch (error: any) {
    console.error("Error fetching revenue analytics:", error)
    res.status(500).json({ error: "Failed to fetch revenue analytics" })
  }
}