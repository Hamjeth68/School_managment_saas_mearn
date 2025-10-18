import { Server as SocketServer } from 'socket.io'
import { Server as HttpServer } from 'http'
import type { SessionUser } from '../middleware/auth.js'
import { School } from '../models/School.js'
import { SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount } from '../models/Account.js'
import jwt from 'jsonwebtoken'
import { ENV } from '../config/env.js'

interface AuthenticatedSocket {
  id: string
  user?: SessionUser
  tenantId?: string
  emit: (event: string, data: any) => void
  join: (room: string) => void
  leave: (room: string) => void
  on: (event: string, callback: Function) => void
  disconnect: (close?: boolean) => void
}

interface RealtimeStats {
  totalSchools: number
  activeSchools: number
  totalUsers: number
  connectedUsers: number
  connectedTenants: number
  lastUpdated: string
}

class RealtimeService {
  private io: SocketServer | null = null
  private connectedUsers = new Map<string, Set<string>>() // userId -> Set<socketId>
  private tenantRooms = new Map<string, Set<string>>() // tenantId -> Set<socketId>
  private adminSockets = new Set<string>() // SaaS Admin socket IDs

  init(server: HttpServer) {
    this.io = new SocketServer(server, {
      cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"],
        credentials: true
      },
      transports: ['websocket', 'polling']
    })

    this.io.on('connection', (socket: any) => {
      console.log(`[Realtime] Socket connected: ${socket.id}`)
      
      // Handle authentication
      socket.on('authenticate', async (data: { token?: string, user?: SessionUser }) => {
        try {
          // In a production app, you'd verify the JWT token here
          // For now, we'll trust the user data passed from the client
          if (data.user) {
            const authenticatedSocket = socket as AuthenticatedSocket
            authenticatedSocket.user = data.user
            authenticatedSocket.tenantId = data.user.tenantId

            // Store user connection
            if (!this.connectedUsers.has(data.user.sub)) {
              this.connectedUsers.set(data.user.sub, new Set())
            }
            this.connectedUsers.get(data.user.sub)!.add(socket.id)

            // Join appropriate rooms
            if (data.user.role === 'saas_owner') {
              socket.join('saas_admin')
              this.adminSockets.add(socket.id)
              console.log(`[Realtime] SaaS Admin joined: ${socket.id}`)
            } else if (data.user.tenantId) {
              socket.join(`tenant_${data.user.tenantId}`)
              if (!this.tenantRooms.has(data.user.tenantId)) {
                this.tenantRooms.set(data.user.tenantId, new Set())
              }
              this.tenantRooms.get(data.user.tenantId)!.add(socket.id)
              console.log(`[Realtime] User joined tenant room: ${data.user.tenantId}`)
            }

            socket.emit('authenticated', { success: true, user: data.user })
            
            // Send initial data
            if (data.user.role === 'saas_owner') {
              this.sendInitialDashboardData(socket)
            }
          } else {
            socket.emit('authentication_error', { error: 'Invalid authentication data' })
          }
        } catch (error) {
          console.error('[Realtime] Authentication error:', error)
          socket.emit('authentication_error', { error: 'Authentication failed' })
        }
      })

      // Handle real-time data requests
      socket.on('subscribe_dashboard_updates', () => {
        const authenticatedSocket = socket as AuthenticatedSocket
        if (authenticatedSocket.user?.role === 'saas_owner') {
          this.sendDashboardUpdate(socket)
        }
      })

      socket.on('subscribe_tenant_updates', (tenantId: string) => {
        const authenticatedSocket = socket as AuthenticatedSocket
        if (authenticatedSocket.user?.role === 'saas_owner' || authenticatedSocket.user?.tenantId === tenantId) {
          socket.join(`tenant_${tenantId}`)
          this.sendTenantUpdate(socket, tenantId)
        }
      })

      // Handle disconnection
      socket.on('disconnect', () => {
        console.log(`[Realtime] Socket disconnected: ${socket.id}`)
        this.handleDisconnect(socket)
      })
    })

    // Start periodic updates
    this.startPeriodicUpdates()
    
    console.log('[Realtime] WebSocket server initialized')
  }

  private handleDisconnect(socket: any) {
    const authenticatedSocket = socket as AuthenticatedSocket
    
    // Remove from admin sockets
    this.adminSockets.delete(socket.id)
    
    // Remove from user connections
    if (authenticatedSocket.user?.sub) {
      const userSockets = this.connectedUsers.get(authenticatedSocket.user.sub)
      if (userSockets) {
        userSockets.delete(socket.id)
        if (userSockets.size === 0) {
          this.connectedUsers.delete(authenticatedSocket.user.sub)
        }
      }
    }

    // Remove from tenant rooms
    if (authenticatedSocket.tenantId) {
      const tenantSockets = this.tenantRooms.get(authenticatedSocket.tenantId)
      if (tenantSockets) {
        tenantSockets.delete(socket.id)
        if (tenantSockets.size === 0) {
          this.tenantRooms.delete(authenticatedSocket.tenantId)
        }
      }
    }
  }

  private async sendInitialDashboardData(socket: any) {
    try {
      const dashboardData = await this.getDashboardKPIs()
      socket.emit('dashboard_data', dashboardData)
    } catch (error) {
      console.error('[Realtime] Error sending initial dashboard data:', error)
    }
  }

  private async sendDashboardUpdate(socket: any) {
    try {
      const dashboardData = await this.getDashboardKPIs()
      socket.emit('dashboard_update', dashboardData)
    } catch (error) {
      console.error('[Realtime] Error sending dashboard update:', error)
    }
  }

  private async sendTenantUpdate(socket: any, tenantId: string) {
    try {
      const school = await School.findOne({ tenantId }).exec()
      if (school) {
        const [adminCount, teacherCount, studentCount, parentCount] = await Promise.all([
          SchoolAdminAccount.countDocuments({ tenantId, isActive: true }),
          TeacherAccount.countDocuments({ tenantId, isActive: true }),
          StudentAccount.countDocuments({ tenantId, isActive: true }),
          ParentAccount.countDocuments({ tenantId, isActive: true })
        ])

        const tenantData = {
          ...school.toJSON(),
          stats: {
            admins: adminCount,
            teachers: teacherCount,
            students: studentCount,
            parents: parentCount,
            totalUsers: adminCount + teacherCount + studentCount + parentCount
          }
        }

        socket.emit('tenant_update', tenantData)
      }
    } catch (error) {
      console.error('[Realtime] Error sending tenant update:', error)
    }
  }

  // Real-time notification methods
  notifyTenantCreated(tenant: any) {
    if (this.io) {
      this.io.to('saas_admin').emit('tenant_created', {
        type: 'tenant_created',
        data: tenant,
        timestamp: new Date().toISOString(),
        message: `New school "${tenant.displayName}" has been created`
      })
      console.log(`[Realtime] Notified admins of new tenant: ${tenant.displayName}`)
    }
  }

  notifyTenantUpdated(tenant: any) {
    if (this.io) {
      this.io.to('saas_admin').emit('tenant_updated', {
        type: 'tenant_updated',
        data: tenant,
        timestamp: new Date().toISOString(),
        message: `School "${tenant.displayName}" has been updated`
      })
      
      // Also notify the specific tenant
      this.io.to(`tenant_${tenant.tenantId}`).emit('tenant_updated', {
        type: 'tenant_updated',
        data: tenant,
        timestamp: new Date().toISOString(),
        message: 'Your school information has been updated'
      })
      console.log(`[Realtime] Notified of tenant update: ${tenant.displayName}`)
    }
  }

  notifyTenantDeleted(tenant: any) {
    if (this.io) {
      this.io.to('saas_admin').emit('tenant_deleted', {
        type: 'tenant_deleted',
        data: tenant,
        timestamp: new Date().toISOString(),
        message: `School "${tenant.displayName}" has been deleted`
      })
      console.log(`[Realtime] Notified admins of deleted tenant: ${tenant.displayName}`)
    }
  }

  notifyUserActivity(tenantId: string, activity: any) {
    if (this.io) {
      // Notify SaaS admins
      this.io.to('saas_admin').emit('user_activity', {
        type: 'user_activity',
        data: activity,
        tenantId,
        timestamp: new Date().toISOString()
      })
      
      // Notify the specific tenant
      this.io.to(`tenant_${tenantId}`).emit('user_activity', {
        type: 'user_activity',
        data: activity,
        timestamp: new Date().toISOString()
      })
    }
  }

  broadcastSystemAlert(alert: { 
    type: 'info' | 'warning' | 'error' | 'success', 
    title: string, 
    message: string 
  }) {
    if (this.io) {
      this.io.emit('system_alert', {
        ...alert,
        timestamp: new Date().toISOString()
      })
      console.log(`[Realtime] System alert broadcasted: ${alert.title}`)
    }
  }

  // Send stats updates to connected admins
  private async broadcastDashboardUpdates() {
    if (this.io && this.adminSockets.size > 0) {
      try {
        const dashboardData = await this.getDashboardKPIs()
        this.io.to('saas_admin').emit('dashboard_update', dashboardData)
        console.log(`[Realtime] Dashboard update sent to ${this.adminSockets.size} admin(s)`)
      } catch (error) {
        console.error('[Realtime] Error broadcasting dashboard updates:', error)
      }
    }
  }

  private async getDashboardKPIs() {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    
    const allSchools = await School.find({}).exec()
    const activeSchools = allSchools.filter(s => s.isActive)
    
    const subscriptionStats = allSchools.reduce((acc, school) => {
      const plan = school.subscription.plan
      acc[plan] = (acc[plan] || 0) + 1
      
      const planPrices = { basic: 99, standard: 199, premium: 399 }
      acc.totalRevenue += planPrices[plan as keyof typeof planPrices] || 0
      
      return acc
    }, { basic: 0, standard: 0, premium: 0, totalRevenue: 0 })
    
    const recentSchools = await School.find({
      createdAt: { $gte: thirtyDaysAgo }
    }).countDocuments()
    
    const [totalAdmins, totalTeachers, totalStudents, totalParents] = await Promise.all([
      SchoolAdminAccount.countDocuments({ isActive: true }),
      TeacherAccount.countDocuments({ isActive: true }),
      StudentAccount.countDocuments({ isActive: true }),
      ParentAccount.countDocuments({ isActive: true })
    ])
    
    const totalUsers = totalAdmins + totalTeachers + totalStudents + totalParents

    return {
      mrr: subscriptionStats.totalRevenue,
      arr: subscriptionStats.totalRevenue * 12,
      totalSchools: allSchools.length,
      activeSchools: activeSchools.length,
      newSchoolsLast30Days: recentSchools,
      totalUsers,
      activeUsers: totalUsers,
      adminUsers: totalAdmins,
      teacherUsers: totalTeachers,
      studentUsers: totalStudents,
      parentUsers: totalParents,
      subscriptionBreakdown: {
        basic: subscriptionStats.basic,
        standard: subscriptionStats.standard,
        premium: subscriptionStats.premium
      },
      connectedUsers: this.connectedUsers.size,
      connectedTenants: this.tenantRooms.size,
      timestamp: new Date().toISOString()
    }
  }

  private startPeriodicUpdates() {
    // Send dashboard updates every 30 seconds
    setInterval(() => {
      this.broadcastDashboardUpdates()
    }, 30000)

    // Send connection stats every 5 minutes
    setInterval(() => {
      if (this.io && this.adminSockets.size > 0) {
        this.io.to('saas_admin').emit('connection_stats', {
          connectedUsers: this.connectedUsers.size,
          connectedTenants: this.tenantRooms.size,
          adminSockets: this.adminSockets.size,
          timestamp: new Date().toISOString()
        })
      }
    }, 300000)
  }

  // Getter for connection stats
  getConnectionStats() {
    return {
      connectedUsers: this.connectedUsers.size,
      connectedTenants: this.tenantRooms.size,
      adminSockets: this.adminSockets.size,
      totalSockets: this.io?.engine?.clientsCount || 0
    }
  }
}

export const realtimeService = new RealtimeService()