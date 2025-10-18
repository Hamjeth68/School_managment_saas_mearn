import Stripe from "stripe"
import { ENV } from "../config/env.js"
import { Subscription, SubscriptionPlan } from "../models/Subscription.js"
import { Invoice, Payment, RevenueRecord } from "../models/Invoice.js"
import { School } from "../models/School.js"

// Initialize Stripe
const stripe = new Stripe(ENV.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
})

export class StripeService {
  /**
   * Create a new customer in Stripe
   */
  static async createCustomer(school: any, billingEmail: string) {
    try {
      const customer = await stripe.customers.create({
        email: billingEmail,
        name: school.displayName,
        metadata: {
          tenantId: school.tenantId,
          schoolId: school._id.toString(),
        },
        address: school.address ? {
          line1: school.address.street,
          city: school.address.city,
          state: school.address.state,
          postal_code: school.address.zipCode,
          country: school.address.country,
        } : undefined,
      })

      return customer
    } catch (error: any) {
      console.error("Error creating Stripe customer:", error)
      throw new Error("Failed to create customer")
    }
  }

  /**
   * Create a subscription plan in Stripe
   */
  static async createSubscriptionPlan(planData: any) {
    try {
      // Create product
      const product = await stripe.products.create({
        name: planData.name,
        description: planData.description,
        metadata: {
          planId: planData.planId,
          maxStudents: planData.maxStudents.toString(),
          maxTeachers: planData.maxTeachers.toString(),
        },
      })

      // Create price
      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: planData.price, // Amount in cents
        currency: planData.currency.toLowerCase(),
        recurring: {
          interval: planData.interval,
        },
        metadata: {
          planId: planData.planId,
        },
      })

      // Update plan with Stripe IDs
      const plan = await SubscriptionPlan.findOneAndUpdate(
        { planId: planData.planId },
        {
          stripeProductId: product.id,
          stripePriceId: price.id,
        },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      )

      return { product, price, plan }
    } catch (error: any) {
      console.error("Error creating subscription plan:", error)
      throw new Error("Failed to create subscription plan")
    }
  }

  /**
   * Create a subscription
   */
  static async createSubscription(customerId: string, priceId: string, tenantId: string, metadata?: any) {
    try {
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        trial_period_days: 30, // 30-day trial
        metadata: {
          tenantId,
          ...metadata,
        },
        expand: ["latest_invoice.payment_intent"],
      })

      return subscription
    } catch (error: any) {
      console.error("Error creating subscription:", error)
      throw new Error("Failed to create subscription")
    }
  }

  /**
   * Update subscription (change plan, quantity, etc.)
   */
  static async updateSubscription(subscriptionId: string, updates: any) {
    try {
      const subscription = await stripe.subscriptions.update(subscriptionId, updates)
      return subscription
    } catch (error: any) {
      console.error("Error updating subscription:", error)
      throw new Error("Failed to update subscription")
    }
  }

  /**
   * Cancel subscription
   */
  static async cancelSubscription(subscriptionId: string, cancelAtPeriodEnd = true) {
    try {
      const subscription = await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: cancelAtPeriodEnd,
      })

      if (!cancelAtPeriodEnd) {
        await stripe.subscriptions.cancel(subscriptionId)
      }

      return subscription
    } catch (error: any) {
      console.error("Error canceling subscription:", error)
      throw new Error("Failed to cancel subscription")
    }
  }

  /**
   * Create a one-time payment intent
   */
  static async createPaymentIntent(amount: number, currency = "usd", customerId?: string, metadata?: any) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency,
        customer: customerId,
        metadata,
        automatic_payment_methods: {
          enabled: true,
        },
      })

      return paymentIntent
    } catch (error: any) {
      console.error("Error creating payment intent:", error)
      throw new Error("Failed to create payment intent")
    }
  }

  /**
   * Retrieve an invoice
   */
  static async getInvoice(invoiceId: string) {
    try {
      const invoice = await stripe.invoices.retrieve(invoiceId)
      return invoice
    } catch (error: any) {
      console.error("Error retrieving invoice:", error)
      throw new Error("Failed to retrieve invoice")
    }
  }

  /**
   * Create a setup intent for saving payment methods
   */
  static async createSetupIntent(customerId: string) {
    try {
      const setupIntent = await stripe.setupIntents.create({
        customer: customerId,
        payment_method_types: ["card"],
        usage: "off_session",
      })

      return setupIntent
    } catch (error: any) {
      console.error("Error creating setup intent:", error)
      throw new Error("Failed to create setup intent")
    }
  }

  /**
   * Get customer's payment methods
   */
  static async getPaymentMethods(customerId: string) {
    try {
      const paymentMethods = await stripe.paymentMethods.list({
        customer: customerId,
        type: "card",
      })

      return paymentMethods
    } catch (error: any) {
      console.error("Error retrieving payment methods:", error)
      throw new Error("Failed to retrieve payment methods")
    }
  }

  /**
   * Handle webhook events
   */
  static async handleWebhook(event: Stripe.Event) {
    try {
      switch (event.type) {
        case "customer.subscription.created":
          await this.handleSubscriptionCreated(event.data.object as Stripe.Subscription)
          break

        case "customer.subscription.updated":
          await this.handleSubscriptionUpdated(event.data.object as Stripe.Subscription)
          break

        case "customer.subscription.deleted":
          await this.handleSubscriptionDeleted(event.data.object as Stripe.Subscription)
          break

        case "invoice.payment_succeeded":
          await this.handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice)
          break

        case "invoice.payment_failed":
          await this.handleInvoicePaymentFailed(event.data.object as Stripe.Invoice)
          break

        case "payment_intent.succeeded":
          await this.handlePaymentSucceeded(event.data.object as Stripe.PaymentIntent)
          break

        case "payment_intent.payment_failed":
          await this.handlePaymentFailed(event.data.object as Stripe.PaymentIntent)
          break

        default:
          console.log(`Unhandled event type: ${event.type}`)
      }
    } catch (error: any) {
      console.error("Error handling webhook:", error)
      throw error
    }
  }

  /**
   * Handle subscription created webhook
   */
  private static async handleSubscriptionCreated(subscription: Stripe.Subscription) {
    const tenantId = subscription.metadata.tenantId
    if (!tenantId) return

    const school = await School.findOne({ tenantId })
    if (!school) return

    // Create subscription record in database
    await Subscription.create({
      tenantId,
      schoolId: school._id,
      planId: subscription.metadata.planId || "basic",
      status: subscription.status,
      currentPeriodStart: new Date(subscription.current_period_start * 1000),
      currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      trialStart: subscription.trial_start ? new Date(subscription.trial_start * 1000) : undefined,
      trialEnd: subscription.trial_end ? new Date(subscription.trial_end * 1000) : undefined,
      stripeCustomerId: subscription.customer as string,
      stripeSubscriptionId: subscription.id,
      billingEmail: school.contactInfo.email,
    })

    console.log(`Subscription created for tenant ${tenantId}`)
  }

  /**
   * Handle subscription updated webhook
   */
  private static async handleSubscriptionUpdated(subscription: Stripe.Subscription) {
    const tenantId = subscription.metadata.tenantId
    if (!tenantId) return

    await Subscription.findOneAndUpdate(
      { stripeSubscriptionId: subscription.id },
      {
        status: subscription.status,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        canceledAt: subscription.canceled_at ? new Date(subscription.canceled_at * 1000) : undefined,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
      }
    )

    console.log(`Subscription updated for tenant ${tenantId}`)
  }

  /**
   * Handle subscription deleted webhook
   */
  private static async handleSubscriptionDeleted(subscription: Stripe.Subscription) {
    const tenantId = subscription.metadata.tenantId
    if (!tenantId) return

    await Subscription.findOneAndUpdate(
      { stripeSubscriptionId: subscription.id },
      {
        status: "canceled",
        canceledAt: new Date(),
      }
    )

    // Optionally deactivate the school
    await School.findOneAndUpdate(
      { tenantId },
      { isActive: false }
    )

    console.log(`Subscription deleted for tenant ${tenantId}`)
  }

  /**
   * Handle invoice payment succeeded webhook
   */
  private static async handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
    const subscriptionId = invoice.subscription as string
    const subscription = await Subscription.findOne({ stripeSubscriptionId: subscriptionId })
    
    if (!subscription) return

    // Create invoice record
    const invoiceRecord = await Invoice.create({
      invoiceNumber: invoice.number || `INV-${Date.now()}`,
      tenantId: subscription.tenantId,
      subscriptionId: subscription._id,
      status: "paid",
      subtotal: invoice.subtotal || 0,
      tax: invoice.tax || 0,
      total: invoice.total || 0,
      amountPaid: invoice.amount_paid || 0,
      amountDue: invoice.amount_due || 0,
      currency: invoice.currency,
      issueDate: new Date(invoice.created * 1000),
      dueDate: new Date(invoice.due_date ? invoice.due_date * 1000 : invoice.created * 1000),
      paidAt: new Date(),
      stripeInvoiceId: invoice.id,
      stripeCustomerId: invoice.customer as string,
      stripeSubscriptionId: subscriptionId,
    })

    // Create payment record
    await Payment.create({
      paymentId: `pay_${Date.now()}`,
      tenantId: subscription.tenantId,
      invoiceId: invoiceRecord._id,
      subscriptionId: subscription._id,
      amount: invoice.amount_paid || 0,
      currency: invoice.currency,
      status: "succeeded",
      paymentMethod: {
        type: "card", // Default, should be updated with actual method
      },
      paidAt: new Date(),
      stripePaymentIntentId: invoice.payment_intent as string,
    })

    // Create revenue record
    await RevenueRecord.create({
      tenantId: subscription.tenantId,
      subscriptionId: subscription._id,
      invoiceId: invoiceRecord._id,
      amount: invoice.amount_paid || 0,
      currency: invoice.currency,
      type: "subscription",
      recognizedAt: new Date(),
      category: "mrr",
      planId: subscription.planId,
    })

    console.log(`Invoice payment succeeded for tenant ${subscription.tenantId}`)
  }

  /**
   * Handle invoice payment failed webhook
   */
  private static async handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
    const subscriptionId = invoice.subscription as string
    const subscription = await Subscription.findOne({ stripeSubscriptionId: subscriptionId })
    
    if (!subscription) return

    // Update subscription status
    await Subscription.findOneAndUpdate(
      { _id: subscription._id },
      { status: "past_due" }
    )

    console.log(`Invoice payment failed for tenant ${subscription.tenantId}`)
  }

  /**
   * Handle payment succeeded webhook
   */
  private static async handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent) {
    const tenantId = paymentIntent.metadata.tenantId
    if (!tenantId) return

    // Update payment record if exists
    await Payment.findOneAndUpdate(
      { stripePaymentIntentId: paymentIntent.id },
      {
        status: "succeeded",
        paidAt: new Date(),
      }
    )

    console.log(`Payment succeeded for tenant ${tenantId}`)
  }

  /**
   * Handle payment failed webhook
   */
  private static async handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
    const tenantId = paymentIntent.metadata.tenantId
    if (!tenantId) return

    // Update payment record if exists
    await Payment.findOneAndUpdate(
      { stripePaymentIntentId: paymentIntent.id },
      {
        status: "failed",
        failedAt: new Date(),
        failureReason: paymentIntent.last_payment_error?.message,
      }
    )

    console.log(`Payment failed for tenant ${tenantId}`)
  }

  /**
   * Get customer billing portal URL
   */
  static async createBillingPortalSession(customerId: string, returnUrl: string) {
    try {
      const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      })

      return session
    } catch (error: any) {
      console.error("Error creating billing portal session:", error)
      throw new Error("Failed to create billing portal session")
    }
  }

  /**
   * Get usage-based billing for overage charges
   */
  static async createUsageRecord(subscriptionItemId: string, quantity: number, timestamp?: number) {
    try {
      const usageRecord = await stripe.subscriptionItems.createUsageRecord(subscriptionItemId, {
        quantity,
        timestamp: timestamp || Math.floor(Date.now() / 1000),
        action: "set",
      })

      return usageRecord
    } catch (error: any) {
      console.error("Error creating usage record:", error)
      throw new Error("Failed to create usage record")
    }
  }
}