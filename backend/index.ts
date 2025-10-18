
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createServer } from "http";

import { connectDatabase } from "./config/database.js";
import { tenantMiddleware } from "./middleware/tenant.js";
import { notFound, errorHandler } from "./middleware/error.js";
import { realtimeService } from "./services/realtime.service.js";

// Security middleware
import { 
  generalRateLimit,
  authRateLimit,
  apiRateLimit,
  strictRateLimit,
  securityHeaders,
  xssProtection,
  logActivity,
  detectSuspiciousActivity,
  corsOptions
} from "./middleware/security.js";

// Route imports
import studentsRouter from "./routes/students.routes.js";
import teachersRouter from "./routes/teachers.routes.js";
import academicRouter from "./routes/academic.routes.js";
import feesRouter from "./routes/fees.routes.js";
import attendanceRouter from "./routes/attendance.routes.js";
import hrRouter from "./routes/hr.routes.js";
import sessionRouter from "./routes/session.routes.js";
import usersRouter from "./routes/users.routes.js";
import saasRouter from "./routes/saas.routes.js";

// New SaaS routes
import authRouter from "./routes/auth.routes.js";
import billingRouter from "./routes/billing.routes.js";
import analyticsRouter from "./routes/analytics.routes.js";
import userManagementRouter from "./routes/user-management.routes.js";

import cookieParser from "cookie-parser";

// Load environment variables from .env file
dotenv.config({ path: './.env' });

const app = express();
const port = process.env.PORT || 5000; // Access environment variables directly

// Trust proxy for correct IP addresses
app.set('trust proxy', 1);

// Security middleware
app.use(securityHeaders());
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(generalRateLimit); // General rate limiting

// Security protection middleware
app.use(xssProtection);
app.use(detectSuspiciousActivity);

// Custom JSON parsing with better error handling
app.use(express.json({ 
  limit: "1mb",
  verify: (req: any, res, buf) => {
    try {
      if (buf && buf.length) {
        const body = buf.toString()
        // Check for common malformed JSON patterns
        if (body.includes(',}') || body.includes(',]')) {
          throw new Error('Trailing comma detected in JSON')
        }
      }
    } catch (e) {
      // Let the default parser handle the error
    }
  }
}));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Activity logging for analytics
app.use(logActivity);

// Debug middleware to catch problematic requests
if (process.env.NODE_ENV !== "production") {
  app.use((req, res, next) => {
    // Only log non-standard requests or those with potential issues
    const userAgent = req.get('User-Agent') || 'unknown'
    const contentType = req.get('Content-Type') || 'none'
    
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
      if (!contentType.includes('application/json') && !contentType.includes('application/x-www-form-urlencoded')) {
        console.log(`[backend:debug] ${req.method} ${req.path} - Content-Type: ${contentType}, User-Agent: ${userAgent}`);
      }
    }
    next();
  });
}

app.use(tenantMiddleware);

// Static uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Routes with specific rate limiting
// Authentication routes with stricter rate limiting
app.use("/api/auth", authRateLimit, authRouter);

// Billing routes with moderate rate limiting
app.use("/api/billing", apiRateLimit, billingRouter);

// Analytics routes with API rate limiting
app.use("/api/analytics", apiRateLimit, analyticsRouter);

// User management routes with strict rate limiting for sensitive operations
app.use("/api/user-management", strictRateLimit, userManagementRouter);

// SaaS owner routes with strict rate limiting
app.use("/api/saas", strictRateLimit, saasRouter);

// Existing routes with API rate limiting
app.use("/api/students", apiRateLimit, studentsRouter);
app.use("/api/teachers", apiRateLimit, teachersRouter);
app.use("/api/academic", apiRateLimit, academicRouter);
app.use("/api/fees", apiRateLimit, feesRouter);
app.use("/api/attendance", apiRateLimit, attendanceRouter);
app.use("/api/hr", apiRateLimit, hrRouter);
app.use("/api/session", apiRateLimit, sessionRouter);
app.use("/api/users", apiRateLimit, usersRouter);

// Health check with more details
app.get("/health", (_req, res) => {
  res.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime()
  });
});

// Real-time connection stats endpoint
app.get("/api/realtime/stats", (_req, res) => {
  const stats = realtimeService.getConnectionStats();
  res.json({
    ...stats,
    timestamp: new Date().toISOString()
  });
});

// Simple test endpoint
app.get("/", (_req, res) => {
  res.json({ message: "School Management API is running", version: "1.0.0" });
});

// 404 and errors
app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDatabase();
  
  // Create HTTP server for Socket.IO
  const server = createServer(app);
  
  // Initialize WebSocket service
  realtimeService.init(server);
  
  server.listen(port, () => {
    console.log(`[backend] HTTP server running on http://localhost:${port}`);
    console.log(`[backend] WebSocket server ready for real-time connections`);
  });
}

if (process.env.JEST_WORKER_ID === undefined) {
  start().catch((err) => {
    console.error("Failed to start server", err);
    process.exit(1);
  });
}
