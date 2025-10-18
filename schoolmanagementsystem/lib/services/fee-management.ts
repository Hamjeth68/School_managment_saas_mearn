"use client"

import { 
  Student,
  FeeStructure,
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
import feeAPI from '@/lib/api/fee-api'

export class FeeManagementService {
  
  /**
   * Create a comprehensive fee account for a student
   */
  static async createStudentFeeAccount(data: {
    studentId: string
    academicYear: string
    totalFee: number
    feeStructure: FeeStructure[]
    scholarships: any[]
    initialPayment?: PaymentRecord
  }): Promise<StudentFeeAccount> {
    try {
      // Create fee account with provided data
      const feeAccount: StudentFeeAccount = {
        id: this.generateId(),
        studentId: data.studentId,
        academicYear: data.academicYear,
        totalFeeAssigned: data.totalFee,
        totalFeePaid: data.initialPayment?.amount || 0,
        totalPendingAmount: data.totalFee - (data.initialPayment?.amount || 0),
        totalOverdueAmount: 0,
        feeStructures: data.feeStructure,
        paymentHistory: data.initialPayment ? [data.initialPayment] : [],
        scholarships: data.scholarships,
        discounts: [],
        lateFees: [],
        status: "current",
        lastPaymentDate: data.initialPayment?.paymentDate,
        nextDueDate: data.feeStructure[0]?.dueDate,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      console.log('Created fee account:', feeAccount)
      return feeAccount
    } catch (error) {
      console.error('Error creating fee account:', error)
      throw error
    }
  }

  /**
   * Automatically generate fee structures for a student based on templates
   */
  static async generateStudentFees(
    student: Student, 
    academicYear: string,
    templateId?: string
  ): Promise<StudentFeeAccount> {
    try {
      // If no template ID provided, get default template for student's class
      let selectedTemplateId = templateId
      if (!selectedTemplateId) {
        const templates = await feeAPI.getFeeTemplates()
        const applicableTemplate = templates.find(t => 
          t.applicableGrades.includes(student.academicInfo.grade) && 
          t.academicYear === academicYear && 
          t.isActive
        )
        
        if (!applicableTemplate) {
          throw new Error(`No applicable fee template found for student ${student.id} in class ${student.academicInfo.grade}`)
        }
        selectedTemplateId = applicableTemplate.id
      }

      // Generate fees using API
      const feeAccount = await feeAPI.generateFeesForStudent(student.id, selectedTemplateId)
      
      console.log('Generated fee account for student:', feeAccount)
      return feeAccount
    } catch (error) {
      console.error('Error generating student fees:', error)
      throw error
    }
  }

  /**
   * Process a payment for a student
   */
  static async processPayment(
    studentId: string,
    paymentData: Omit<PaymentRecord, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<PaymentRecord> {
    try {
      // Validate payment data
      this.validatePaymentData(paymentData)

      // Create payment using API
      const payment = await feeAPI.createPayment({
        ...paymentData,
        studentId
      })

      console.log('Payment processed:', payment)
      return payment
    } catch (error) {
      console.error('Error processing payment:', error)
      throw error
    }
  }

  /**
   * Calculate outstanding fees for a student
   */
  static async calculateOutstandingFees(studentId: string): Promise<{
    totalOutstanding: number
    overdueAmount: number
    pendingAmount: number
    breakdown: Array<{
      feeType: string
      amount: number
      dueDate: string
      status: string
    }>
  }> {

    try {
      // Fetch student fee account from API
      const feeAccount = await feeAPI.getStudentFeeAccount(studentId)
      
      const breakdown = feeAccount.feeStructures
        .filter(fee => fee.isActive)
        .map(fee => ({
          feeType: fee.category,
          amount: fee.amount,
          dueDate: fee.dueDate.toISOString(),
          status: 'pending'
        }))

      return {
        totalOutstanding: feeAccount.totalPendingAmount + feeAccount.totalOverdueAmount,
        overdueAmount: feeAccount.totalOverdueAmount,
        pendingAmount: feeAccount.totalPendingAmount,
        breakdown
      }
    } catch (error) {
      console.error('Error calculating outstanding fees:', error)
      throw error
    }
  }

  /**
   * Apply fee adjustments (discounts, waivers, additional fees)
   */
  static async applyFeeAdjustment(
    studentId: string,
    adjustmentData: {
      type: 'discount' | 'waiver' | 'additional_fee' | 'late_fee_waiver'
      amount: number
      reason: string
      description?: string
    }
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const feeAccount = await feeAPI.getStudentFeeAccount(studentId)
      
      if (!feeAccount) {
        return { success: false, error: `Fee account not found for student ${studentId}` }
      }

      switch (adjustmentData.type) {
        case 'discount':
        case 'waiver':
        case 'additional_fee':
        case 'late_fee_waiver':
          await feeAPI.createFeeDiscount({
            studentId,
            type: adjustmentData.type === 'discount' ? 'percentage' : 'fixed_amount',
            value: adjustmentData.amount,
            reason: adjustmentData.reason,
            applicableComponents: [],
            validFrom: new Date(),
            validTo: new Date(new Date().getFullYear() + 1, 11, 31),
            approvedBy: 'system',
            approvedAt: new Date(),
            status: 'active',
            currentUsage: 0
          })
          break

        default:
          return { success: false, error: 'Invalid adjustment type' }
      }

      return { success: true }
    } catch (error) {
      console.error('Error applying fee adjustment:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  /**
   * Get analytics data for fee management
   */
  static async getFeeAnalytics(filters?: {
    dateFrom?: string
    dateTo?: string
    classId?: string
    academicYear?: string
  }) {
    try {
      return await feeAPI.getFeeAnalytics(filters)
    } catch (error) {
      console.error('Error fetching fee analytics:', error)
      throw error
    }
  }

  /**
   * Get outstanding fees with detailed breakdown
   */
  static async getOutstandingFeesReport(filters?: {
    classId?: string
    status?: 'pending' | 'overdue'
    page?: number
    limit?: number
  }) {
    try {
      return await feeAPI.getOutstandingFees(filters)
    } catch (error) {
      console.error('Error fetching outstanding fees:', error)
      throw error
    }
  }

  // Helper methods
  static validatePaymentData(paymentData: any): void {
    if (!paymentData.amount || paymentData.amount <= 0) {
      throw new Error('Payment amount must be greater than 0')
    }
    if (!paymentData.paymentMethod) {
      throw new Error('Payment method is required')
    }
  }

  static generateId(): string {
    return `fee_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  static generateReceiptNumber(): string {
    return `RCP${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
  }

  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }
}
