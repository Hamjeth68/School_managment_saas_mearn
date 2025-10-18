/**
 * Mock API Service for Development
 * Provides test data when backend is not available
 */

import { type School, type DashboardKPIs, type ApiResponse } from './api-client'

// Mock data
const mockSchools: School[] = [
  {
    id: '1',
    tenantId: 'school-001',
    name: 'greenwood-high',
    displayName: 'Greenwood High School',
    description: 'A premier educational institution',
    contactInfo: {
      email: 'admin@greenwood.edu',
      phone: '+1-555-0123',
      website: 'https://greenwood.edu',
      address: '123 School Street, Education City, EC 12345'
    },
    subscription: {
      plan: 'premium',
      status: 'active',
      startDate: '2024-01-01T00:00:00.000Z',
      endDate: '2024-12-31T23:59:59.999Z',
      maxStudents: 1000,
      maxTeachers: 50,
      features: ['analytics', 'api_access', 'premium_support']
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-10-15T10:30:00.000Z',
    settings: {
      timezone: 'America/New_York',
      currency: 'USD',
      language: 'en',
      dateFormat: 'MM/DD/YYYY'
    },
    stats: {
      admins: 3,
      teachers: 45,
      students: 850,
      parents: 700,
      totalUsers: 1598
    }
  },
  {
    id: '2',
    tenantId: 'school-002',
    name: 'riverside-academy',
    displayName: 'Riverside Academy',
    description: 'Excellence in education since 1985',
    contactInfo: {
      email: 'contact@riverside.edu',
      phone: '+1-555-0456',
      website: 'https://riverside-academy.edu'
    },
    subscription: {
      plan: 'standard',
      status: 'active',
      startDate: '2024-02-01T00:00:00.000Z',
      maxStudents: 500,
      maxTeachers: 25,
      features: ['basic_analytics', 'support']
    },
    isActive: true,
    createdAt: '2024-02-01T00:00:00.000Z',
    updatedAt: '2024-10-14T15:20:00.000Z',
    settings: {
      timezone: 'America/Los_Angeles',
      currency: 'USD',
      language: 'en',
      dateFormat: 'MM/DD/YYYY'
    },
    stats: {
      admins: 2,
      teachers: 22,
      students: 425,
      parents: 380,
      totalUsers: 829
    }
  },
  {
    id: '3',
    tenantId: 'school-003',
    name: 'mountain-view-school',
    displayName: 'Mountain View School',
    description: 'Quality education in a mountain setting',
    contactInfo: {
      email: 'info@mountainview.edu',
      phone: '+1-555-0789'
    },
    subscription: {
      plan: 'basic',
      status: 'trial',
      startDate: '2024-10-01T00:00:00.000Z',
      endDate: '2024-11-01T00:00:00.000Z',
      maxStudents: 100,
      maxTeachers: 10,
      features: ['basic_features']
    },
    isActive: true,
    createdAt: '2024-10-01T00:00:00.000Z',
    updatedAt: '2024-10-17T08:45:00.000Z',
    settings: {
      timezone: 'America/Denver',
      currency: 'USD',
      language: 'en',
      dateFormat: 'MM/DD/YYYY'
    },
    stats: {
      admins: 1,
      teachers: 8,
      students: 75,
      parents: 65,
      totalUsers: 149
    }
  }
]

const mockDashboardKPIs: DashboardKPIs = {
  mrr: 15750,
  arr: 189000,
  totalSchools: 3,
  activeSchools: 3,
  newSchoolsLast30Days: 1,
  totalUsers: 2576,
  activeUsers: 2234,
  adminUsers: 6,
  teacherUsers: 75,
  studentUsers: 1350,
  parentUsers: 1145,
  subscriptionBreakdown: {
    basic: 1,
    standard: 1,
    premium: 1
  },
  systemHealth: {
    uptime: 99.9,
    apiLatency: 120,
    dbLatency: 45,
    errorRate: 0.1
  },
  monthlyGrowthRate: 12.5,
  churnRate: 2.1,
  arpu: 525
}

class MockApiService {
  private delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getSchools(params?: {
    page?: number
    limit?: number
    search?: string
    status?: string
    plan?: string
  }): Promise<ApiResponse<{
    schools: School[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
      hasNext: boolean
      hasPrev: boolean
    }
  }>> {
    await this.delay()

    let filteredSchools = [...mockSchools]

    // Apply filters
    if (params?.search) {
      const search = params.search.toLowerCase()
      filteredSchools = filteredSchools.filter(school => 
        school.displayName.toLowerCase().includes(search) ||
        school.name.toLowerCase().includes(search) ||
        school.contactInfo.email.toLowerCase().includes(search)
      )
    }

    if (params?.status && params.status !== 'all') {
      filteredSchools = filteredSchools.filter(school => 
        school.subscription.status === params.status
      )
    }

    if (params?.plan && params.plan !== 'all') {
      filteredSchools = filteredSchools.filter(school => 
        school.subscription.plan === params.plan
      )
    }

    // Pagination
    const page = params?.page || 1
    const limit = params?.limit || 10
    const total = filteredSchools.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const schools = filteredSchools.slice(startIndex, endIndex)

    return {
      success: true,
      data: {
        schools,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    }
  }

  async getSchool(schoolId: string): Promise<ApiResponse<School & { stats: any }>> {
    await this.delay()
    
    const school = mockSchools.find(s => s.id === schoolId)
    
    if (!school) {
      return {
        success: false,
        error: 'School not found'
      }
    }

    return {
      success: true,
      data: {
        ...school,
        stats: school.stats
      }
    }
  }

  async createSchool(schoolData: any): Promise<ApiResponse<{
    school: School
    admin: any
    message: string
  }>> {
    await this.delay(1000)

    const newSchool: School = {
      id: Date.now().toString(),
      tenantId: `school-${Date.now()}`,
      name: schoolData.schoolName,
      displayName: schoolData.displayName,
      description: '',
      contactInfo: {
        email: schoolData.contactEmail,
        phone: schoolData.contactPhone || '',
        website: schoolData.website || ''
      },
      subscription: {
        plan: schoolData.subscriptionPlan || 'basic',
        status: 'active',
        startDate: new Date().toISOString(),
        maxStudents: 100,
        maxTeachers: 10,
        features: ['basic_features']
      },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      settings: {
        timezone: 'UTC',
        currency: 'USD',
        language: 'en',
        dateFormat: 'MM/DD/YYYY'
      },
      stats: {
        admins: 1,
        teachers: 0,
        students: 0,
        parents: 0,
        totalUsers: 1
      }
    }

    // Add to mock data
    mockSchools.push(newSchool)

    return {
      success: true,
      data: {
        school: newSchool,
        admin: {
          id: Date.now().toString(),
          email: schoolData.adminDetails.email,
          firstName: schoolData.adminDetails.firstName,
          lastName: schoolData.adminDetails.lastName
        },
        message: 'School created successfully'
      }
    }
  }

  async updateSchool(schoolId: string, data: any): Promise<ApiResponse<{
    message: string
    school: School
  }>> {
    await this.delay(800)

    const schoolIndex = mockSchools.findIndex(s => s.id === schoolId)
    
    if (schoolIndex === -1) {
      return {
        success: false,
        error: 'School not found'
      }
    }

    // Update school data
    const updatedSchool = {
      ...mockSchools[schoolIndex],
      ...data,
      updatedAt: new Date().toISOString()
    }
    
    mockSchools[schoolIndex] = updatedSchool

    return {
      success: true,
      data: {
        message: 'School updated successfully',
        school: updatedSchool
      }
    }
  }

  async bulkUpdateSchools(schoolIds: string[], operation: string): Promise<ApiResponse<{
    message: string
    modifiedCount: number
    matchedCount: number
  }>> {
    await this.delay(1200)

    const matchedCount = schoolIds.length
    let modifiedCount = 0

    switch (operation) {
      case 'activate':
        schoolIds.forEach(id => {
          const school = mockSchools.find(s => s.id === id)
          if (school) {
            school.subscription.status = 'active'
            school.isActive = true
            modifiedCount++
          }
        })
        break
      
      case 'suspend':
        schoolIds.forEach(id => {
          const school = mockSchools.find(s => s.id === id)
          if (school) {
            school.subscription.status = 'suspended'
            school.isActive = false
            modifiedCount++
          }
        })
        break
        
      case 'delete':
        schoolIds.forEach(id => {
          const index = mockSchools.findIndex(s => s.id === id)
          if (index !== -1) {
            mockSchools.splice(index, 1)
            modifiedCount++
          }
        })
        break
    }

    return {
      success: true,
      data: {
        message: `Bulk ${operation} completed successfully`,
        modifiedCount,
        matchedCount
      }
    }
  }

  async getDashboardKPIs(): Promise<ApiResponse<DashboardKPIs>> {
    await this.delay()
    
    return {
      success: true,
      data: mockDashboardKPIs
    }
  }

  async login(credentials: any): Promise<ApiResponse<any>> {
    await this.delay(1000)

    // Mock login - accept any credentials for demo
    if (credentials.loginId && credentials.password) {
      return {
        success: true,
        data: {
          user: {
            id: 'mock-user-1',
            loginId: credentials.loginId,
            firstName: 'SaaS',
            lastName: 'Owner',
            email: credentials.loginId.includes('@') ? credentials.loginId : 'admin@taksilasys.com',
            role: 'saas_owner',
            tenantId: 'saas-platform',
            permissions: ['*']
          },
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        }
      }
    }

    return {
      success: false,
      error: 'Invalid credentials'
    }
  }

  async getCurrentUser(): Promise<ApiResponse<{ user: any }>> {
    await this.delay(300)

    return {
      success: true,
      data: {
        user: {
          id: 'mock-user-1',
          loginId: 'admin',
          firstName: 'SaaS',
          lastName: 'Owner',
          email: 'admin@taksilasys.com',
          role: 'saas_owner',
          tenantId: 'saas-platform',
          permissions: ['*']
        }
      }
    }
  }

  async healthCheck(): Promise<boolean> {
    await this.delay(100)
    return true
  }
}

export const mockApi = new MockApiService()