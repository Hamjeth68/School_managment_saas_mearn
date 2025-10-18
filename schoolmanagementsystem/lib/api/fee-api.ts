import { 
  FeeTemplate, 
  FeeComponent, 
  FeeGenerationRule, 
  StudentFeeAccount, 
  PaymentRecord, 
  FeeDiscount, 
  LateFee, 
  FeeCollection, 
  FeeReport 
} from '@/types/student'

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api'

class FeeAPI {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getAuthToken()}`,
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  private getAuthToken(): string {
    // Get token from auth store or localStorage
    return localStorage.getItem('auth_token') || ''
  }

  // Fee Template Management
  async getFeeTemplates(): Promise<FeeTemplate[]> {
    return this.request<FeeTemplate[]>('/fees/templates')
  }

  async getFeeTemplate(id: string): Promise<FeeTemplate> {
    return this.request<FeeTemplate>(`/fees/templates/${id}`)
  }

  async createFeeTemplate(template: Omit<FeeTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<FeeTemplate> {
    return this.request<FeeTemplate>('/fees/templates', {
      method: 'POST',
      body: JSON.stringify(template),
    })
  }

  async updateFeeTemplate(id: string, template: Partial<FeeTemplate>): Promise<FeeTemplate> {
    return this.request<FeeTemplate>(`/fees/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(template),
    })
  }

  async deleteFeeTemplate(id: string): Promise<void> {
    return this.request<void>(`/fees/templates/${id}`, {
      method: 'DELETE',
    })
  }

  // Fee Components
  async getFeeComponents(): Promise<FeeComponent[]> {
    return this.request<FeeComponent[]>('/fees/components')
  }

  async createFeeComponent(component: Omit<FeeComponent, 'id'>): Promise<FeeComponent> {
    return this.request<FeeComponent>('/fees/components', {
      method: 'POST',
      body: JSON.stringify(component),
    })
  }

  async updateFeeComponent(id: string, component: Partial<FeeComponent>): Promise<FeeComponent> {
    return this.request<FeeComponent>(`/fees/components/${id}`, {
      method: 'PUT',
      body: JSON.stringify(component),
    })
  }

  async deleteFeeComponent(id: string): Promise<void> {
    return this.request<void>(`/fees/components/${id}`, {
      method: 'DELETE',
    })
  }

  // Student Fee Accounts
  async getStudentFeeAccount(studentId: string): Promise<StudentFeeAccount> {
    return this.request<StudentFeeAccount>(`/students/${studentId}/fee-account`)
  }

  async createStudentFeeAccount(account: Omit<StudentFeeAccount, 'id' | 'createdAt' | 'updatedAt'>): Promise<StudentFeeAccount> {
    return this.request<StudentFeeAccount>('/fees/accounts', {
      method: 'POST',
      body: JSON.stringify(account),
    })
  }

  async updateStudentFeeAccount(id: string, account: Partial<StudentFeeAccount>): Promise<StudentFeeAccount> {
    return this.request<StudentFeeAccount>(`/fees/accounts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(account),
    })
  }

  // Fee Generation
  async generateFeesForStudent(studentId: string, templateId: string): Promise<StudentFeeAccount> {
    return this.request<StudentFeeAccount>('/fees/generate', {
      method: 'POST',
      body: JSON.stringify({ studentId, templateId }),
    })
  }

  async generateBulkFees(data: { 
    studentIds: string[], 
    templateId: string,
    academicYear: string 
  }): Promise<{ success: string[], failed: string[] }> {
    return this.request('/fees/generate/bulk', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Payment Processing
  async getPaymentRecords(filters?: {
    studentId?: string
    status?: string
    dateFrom?: string
    dateTo?: string
    page?: number
    limit?: number
  }): Promise<{ payments: PaymentRecord[], total: number, page: number, totalPages: number }> {
    const queryParams = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/fees/payments${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return this.request(endpoint)
  }

  async createPayment(payment: Omit<PaymentRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<PaymentRecord> {
    return this.request<PaymentRecord>('/fees/payments', {
      method: 'POST',
      body: JSON.stringify(payment),
    })
  }

  async updatePayment(id: string, payment: Partial<PaymentRecord>): Promise<PaymentRecord> {
    return this.request<PaymentRecord>(`/fees/payments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payment),
    })
  }

  async verifyPayment(paymentId: string): Promise<PaymentRecord> {
    return this.request<PaymentRecord>(`/fees/payments/${paymentId}/verify`, {
      method: 'POST',
    })
  }

  // Fee Discounts and Scholarships
  async getFeeDiscounts(studentId?: string): Promise<FeeDiscount[]> {
    const endpoint = studentId ? `/fees/discounts?studentId=${studentId}` : '/fees/discounts'
    return this.request<FeeDiscount[]>(endpoint)
  }

  async createFeeDiscount(discount: Omit<FeeDiscount, 'id' | 'createdAt' | 'updatedAt'>): Promise<FeeDiscount> {
    return this.request<FeeDiscount>('/fees/discounts', {
      method: 'POST',
      body: JSON.stringify(discount),
    })
  }

  async updateFeeDiscount(id: string, discount: Partial<FeeDiscount>): Promise<FeeDiscount> {
    return this.request<FeeDiscount>(`/fees/discounts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(discount),
    })
  }

  async deleteFeeDiscount(id: string): Promise<void> {
    return this.request<void>(`/fees/discounts/${id}`, {
      method: 'DELETE',
    })
  }

  // Late Fees
  async getLateFees(studentId?: string): Promise<LateFee[]> {
    const endpoint = studentId ? `/fees/late-fees?studentId=${studentId}` : '/fees/late-fees'
    return this.request<LateFee[]>(endpoint)
  }

  async calculateLateFees(studentId: string): Promise<LateFee[]> {
    return this.request<LateFee[]>(`/fees/late-fees/calculate/${studentId}`, {
      method: 'POST',
    })
  }

  async applyLateFees(studentId: string, lateFees: LateFee[]): Promise<StudentFeeAccount> {
    return this.request<StudentFeeAccount>(`/fees/late-fees/apply/${studentId}`, {
      method: 'POST',
      body: JSON.stringify({ lateFees }),
    })
  }

  // Fee Collections
  async getFeeCollections(filters?: {
    status?: string
    dateFrom?: string
    dateTo?: string
    page?: number
    limit?: number
  }): Promise<{ collections: FeeCollection[], total: number, page: number, totalPages: number }> {
    const queryParams = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/fees/collections${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return this.request(endpoint)
  }

  async createFeeCollection(collection: Omit<FeeCollection, 'id' | 'createdAt' | 'updatedAt'>): Promise<FeeCollection> {
    return this.request<FeeCollection>('/fees/collections', {
      method: 'POST',
      body: JSON.stringify(collection),
    })
  }

  async updateFeeCollection(id: string, collection: Partial<FeeCollection>): Promise<FeeCollection> {
    return this.request<FeeCollection>(`/fees/collections/${id}`, {
      method: 'PUT',
      body: JSON.stringify(collection),
    })
  }

  // Fee Reports
  async getFeeReports(filters?: {
    type?: string
    dateFrom?: string
    dateTo?: string
    page?: number
    limit?: number
  }): Promise<{ reports: FeeReport[], total: number, page: number, totalPages: number }> {
    const queryParams = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/fees/reports${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return this.request(endpoint)
  }

  async generateFeeReport(reportData: {
    type: string
    filters: Record<string, any>
    format: 'pdf' | 'excel' | 'csv'
  }): Promise<FeeReport> {
    return this.request<FeeReport>('/fees/reports/generate', {
      method: 'POST',
      body: JSON.stringify(reportData),
    })
  }

  async downloadReport(reportId: string): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/fees/reports/${reportId}/download`, {
      headers: {
        'Authorization': `Bearer ${this.getAuthToken()}`,
      },
    })
    
    if (!response.ok) {
      throw new Error(`Failed to download report: ${response.statusText}`)
    }
    
    return response.blob()
  }

  // Analytics and Statistics
  async getFeeAnalytics(filters?: {
    dateFrom?: string
    dateTo?: string
    classId?: string
    academicYear?: string
  }): Promise<{
    totalRevenue: number
    pendingAmount: number
    overdueAmount: number
    collectionRate: number
    monthlyRevenue: Array<{ month: string, revenue: number }>
    feeDistribution: Array<{ name: string, value: number, color: string }>
    paymentMethods: Array<{ method: string, count: number, amount: number }>
  }> {
    const queryParams = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/fees/analytics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return this.request(endpoint)
  }

  async getOutstandingFees(filters?: {
    classId?: string
    status?: 'pending' | 'overdue'
    page?: number
    limit?: number
  }): Promise<{
    fees: Array<{
      studentId: string
      studentName: string
      class: string
      totalOutstanding: number
      overdueAmount: number
      lastPaymentDate?: string
      fees: Array<{
        id: string
        type: string
        amount: number
        dueDate: string
        status: string
      }>
    }>
    total: number
    page: number
    totalPages: number
  }> {
    const queryParams = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/fees/outstanding${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return this.request(endpoint)
  }
}

// Export singleton instance
export const feeAPI = new FeeAPI()
export default feeAPI
