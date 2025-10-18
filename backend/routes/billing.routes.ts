import { Router } from "express"
import { requireAuth, requireRole } from "../middleware/auth.js"
import {
  getSubscriptionPlans,
  createSubscriptionPlan,
  getSubscription,
  createSubscription,
  updateSubscription,
  getInvoices,
  getPayments,
  handleStripeWebhook,
  createBillingPortalSession,
  getUsageRecords,
  getRevenueAnalytics
} from "../controllers/billing.controller.js"

const router = Router()

// Public routes
router.get("/plans", getSubscriptionPlans) // Public endpoint for plan listing

// Stripe webhook (no auth required, but signature validation)
router.post("/webhooks/stripe", handleStripeWebhook)

// Protected routes
router.use(requireAuth)

// SaaS Owner only routes
router.post("/plans", requireRole("saas_owner"), createSubscriptionPlan)
router.get("/analytics/revenue", requireRole("saas_owner"), getRevenueAnalytics)

// Subscription management
router.get("/subscriptions/:tenantId", getSubscription)
router.post("/subscriptions", requireRole("saas_owner"), createSubscription)
router.put("/subscriptions/:tenantId", updateSubscription)

// Invoice management
router.get("/invoices/:tenantId", getInvoices)

// Payment management
router.get("/payments/:tenantId", getPayments)

// Usage tracking
router.get("/usage/:tenantId", getUsageRecords)

// Billing portal
router.post("/portal/:tenantId", createBillingPortalSession)

export default router