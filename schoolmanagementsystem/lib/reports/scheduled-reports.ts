import { format, addDays, addWeeks, addMonths } from 'date-fns'
import type { StudentAnalytics, StudentFilters } from '@/types/student'
import { notificationService } from '@/lib/auth/account-provisioning'

export interface ScheduledReport {
  id: string
  name: string
  description: string
  type: 'attendance' | 'performance' | 'fees' | 'comprehensive' | 'custom'
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'
  recipients: ReportRecipient[]
  filters: StudentFilters
  format: 'pdf' | 'excel' | 'csv'
  isActive: boolean
  lastRun?: Date
  nextRun: Date
  createdBy: string
  createdAt: Date
  template?: ReportTemplate
}

export interface ReportRecipient {
  id: string
  name: string
  email: string
  role: 'admin' | 'teacher' | 'parent'
  notificationPreferences: {
    email: boolean
    sms: boolean
    push: boolean
  }
}

export interface ReportTemplate {
  id: string
  name: string
  sections: ReportSection[]
  styling: ReportStyling
}

export interface ReportSection {
  id: string
  type: 'summary' | 'chart' | 'table' | 'text' | 'kpi'
  title: string
  data: any
  config: Record<string, any>
}

export interface ReportStyling {
  theme: 'default' | 'modern' | 'minimal'
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  logo?: string
  header?: string
  footer?: string
}

export interface ReportGeneration {
  id: string
  reportId: string
  status: 'pending' | 'generating' | 'completed' | 'failed'
  progress: number
  startedAt: Date
  completedAt?: Date
  downloadUrl?: string
  error?: string
  size?: number
}

export class ScheduledReportsService {
  private reports: ScheduledReport[] = []
  private generations: ReportGeneration[] = []

  /**
   * Create a new scheduled report
   */
  async createScheduledReport(reportData: Omit<ScheduledReport, 'id' | 'createdAt' | 'nextRun'>): Promise<ScheduledReport> {
    const report: ScheduledReport = {
      ...reportData,
      id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      nextRun: this.calculateNextRun(reportData.frequency),
    }

    this.reports.push(report)
    return report
  }

  /**
   * Update an existing scheduled report
   */
  async updateScheduledReport(id: string, updates: Partial<ScheduledReport>): Promise<ScheduledReport> {
    const reportIndex = this.reports.findIndex(r => r.id === id)
    if (reportIndex === -1) {
      throw new Error('Report not found')
    }

    const updatedReport = { ...this.reports[reportIndex], ...updates }
    
    // Recalculate next run if frequency changed
    if (updates.frequency) {
      updatedReport.nextRun = this.calculateNextRun(updates.frequency)
    }

    this.reports[reportIndex] = updatedReport
    return updatedReport
  }

  /**
   * Delete a scheduled report
   */
  async deleteScheduledReport(id: string): Promise<void> {
    this.reports = this.reports.filter(r => r.id !== id)
  }

  /**
   * Get all scheduled reports
   */
  async getScheduledReports(filters?: { isActive?: boolean; type?: string }): Promise<ScheduledReport[]> {
    let filteredReports = [...this.reports]

    if (filters?.isActive !== undefined) {
      filteredReports = filteredReports.filter(r => r.isActive === filters.isActive)
    }

    if (filters?.type) {
      filteredReports = filteredReports.filter(r => r.type === filters.type)
    }

    return filteredReports.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  /**
   * Get reports due for execution
   */
  async getDueReports(): Promise<ScheduledReport[]> {
    const now = new Date()
    return this.reports.filter(r => r.isActive && r.nextRun <= now)
  }

  /**
   * Execute a scheduled report
   */
  async executeReport(reportId: string): Promise<ReportGeneration> {
    const report = this.reports.find(r => r.id === reportId)
    if (!report) {
      throw new Error('Report not found')
    }

    const generation: ReportGeneration = {
      id: `gen_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      reportId,
      status: 'pending',
      progress: 0,
      startedAt: new Date(),
    }

    this.generations.push(generation)

    // Start report generation in background
    this.generateReportAsync(generation, report)

    return generation
  }

  /**
   * Get report generation status
   */
  async getReportGeneration(id: string): Promise<ReportGeneration | null> {
    return this.generations.find(g => g.id === id) || null
  }

  /**
   * Get all report generations
   */
  async getReportGenerations(reportId?: string): Promise<ReportGeneration[]> {
    let generations = [...this.generations]
    
    if (reportId) {
      generations = generations.filter(g => g.reportId === reportId)
    }

    return generations.sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
  }

  /**
   * Generate report data based on type and filters
   */
  async generateReportData(report: ScheduledReport): Promise<any> {
    switch (report.type) {
      case 'attendance':
        return this.generateAttendanceReport(report.filters)
      case 'performance':
        return this.generatePerformanceReport(report.filters)
      case 'fees':
        return this.generateFeesReport(report.filters)
      case 'comprehensive':
        return this.generateComprehensiveReport(report.filters)
      case 'custom':
        return this.generateCustomReport(report)
      default:
        throw new Error(`Unsupported report type: ${report.type}`)
    }
  }

  /**
   * Send report to recipients
   */
  async sendReportToRecipients(report: ScheduledReport, downloadUrl: string): Promise<void> {
    const emailPromises = report.recipients
      .filter(r => r.notificationPreferences.email)
      .map(recipient => this.sendReportEmail(recipient, report, downloadUrl))

    const smsPromises = report.recipients
      .filter(r => r.notificationPreferences.sms)
      .map(recipient => this.sendReportSMS(recipient, report, downloadUrl))

    await Promise.all([...emailPromises, ...smsPromises])
  }

  /**
   * Create default report templates
   */
  getDefaultReportTemplates(): ReportTemplate[] {
    return [
      {
        id: 'attendance-summary',
        name: 'Attendance Summary',
        sections: [
          {
            id: 'kpi-section',
            type: 'kpi',
            title: 'Key Metrics',
            data: {},
            config: {
              metrics: ['totalStudents', 'averageAttendance', 'absentToday', 'chronicAbsentees']
            }
          },
          {
            id: 'attendance-chart',
            type: 'chart',
            title: 'Attendance Trend',
            data: {},
            config: {
              chartType: 'line',
              period: 'last30days'
            }
          },
          {
            id: 'low-attendance-table',
            type: 'table',
            title: 'Students with Low Attendance',
            data: {},
            config: {
              threshold: 85,
              columns: ['name', 'grade', 'attendance', 'daysAbsent']
            }
          }
        ],
        styling: {
          theme: 'default',
          colors: {
            primary: '#2563eb',
            secondary: '#64748b',
            accent: '#10b981'
          }
        }
      },
      {
        id: 'performance-report',
        name: 'Academic Performance Report',
        sections: [
          {
            id: 'performance-summary',
            type: 'summary',
            title: 'Performance Overview',
            data: {},
            config: {}
          },
          {
            id: 'grade-distribution',
            type: 'chart',
            title: 'Grade Distribution',
            data: {},
            config: {
              chartType: 'pie'
            }
          },
          {
            id: 'top-performers',
            type: 'table',
            title: 'Top Performers',
            data: {},
            config: {
              limit: 10,
              columns: ['name', 'grade', 'averageScore', 'rank']
            }
          }
        ],
        styling: {
          theme: 'modern',
          colors: {
            primary: '#7c3aed',
            secondary: '#64748b',
            accent: '#f59e0b'
          }
        }
      }
    ]
  }

  private async generateReportAsync(generation: ReportGeneration, report: ScheduledReport): Promise<void> {
    try {
      // Update status to generating
      generation.status = 'generating'
      generation.progress = 10

      // Generate report data
      const reportData = await this.generateReportData(report)
      generation.progress = 50

      // Generate file based on format
      const fileData = await this.generateReportFile(reportData, report.format, report.template)
      generation.progress = 80

      // Upload file and get download URL
      const downloadUrl = await this.uploadReportFile(fileData, report)
      generation.progress = 90

      // Send to recipients
      await this.sendReportToRecipients(report, downloadUrl)
      generation.progress = 100

      // Update generation status
      generation.status = 'completed'
      generation.completedAt = new Date()
      generation.downloadUrl = downloadUrl
      generation.size = fileData.length

      // Update report last run and next run
      const reportIndex = this.reports.findIndex(r => r.id === report.id)
      if (reportIndex !== -1) {
        this.reports[reportIndex].lastRun = new Date()
        this.reports[reportIndex].nextRun = this.calculateNextRun(report.frequency)
      }

    } catch (error: any) {
      generation.status = 'failed'
      generation.error = error.message
      generation.completedAt = new Date()
    }
  }

  private calculateNextRun(frequency: ScheduledReport['frequency']): Date {
    const now = new Date()
    
    switch (frequency) {
      case 'daily':
        return addDays(now, 1)
      case 'weekly':
        return addWeeks(now, 1)
      case 'monthly':
        return addMonths(now, 1)
      case 'quarterly':
        return addMonths(now, 3)
      default:
        return addDays(now, 1)
    }
  }

  private async generateAttendanceReport(filters: StudentFilters): Promise<any> {
    // Mock attendance report data
    return {
      summary: {
        totalStudents: 225,
        averageAttendance: 92.5,
        absentToday: 18,
        chronicAbsentees: 12
      },
      trends: [
        { date: '2024-01-01', attendance: 94 },
        { date: '2024-01-02', attendance: 91 },
        { date: '2024-01-03', attendance: 93 },
      ],
      lowAttendanceStudents: [
        { name: 'John Doe', grade: 'Grade 5', attendance: 78, daysAbsent: 22 },
        { name: 'Jane Smith', grade: 'Grade 4', attendance: 82, daysAbsent: 18 },
      ]
    }
  }

  private async generatePerformanceReport(filters: StudentFilters): Promise<any> {
    // Mock performance report data
    return {
      summary: {
        averageScore: 85.2,
        totalAssignments: 156,
        completionRate: 94.8
      },
      gradeDistribution: [
        { grade: 'A+', count: 45 },
        { grade: 'A', count: 78 },
        { grade: 'B+', count: 65 },
        { grade: 'B', count: 32 },
        { grade: 'C+', count: 5 }
      ],
      topPerformers: [
        { name: 'Sarah Johnson', grade: 'Grade 5', averageScore: 98, rank: 1 },
        { name: 'Michael Chen', grade: 'Grade 4', averageScore: 96, rank: 2 },
      ]
    }
  }

  private async generateFeesReport(filters: StudentFilters): Promise<any> {
    // Mock fees report data
    return {
      summary: {
        totalFees: 2250000,
        collected: 1912500,
        pending: 225000,
        overdue: 112500
      },
      collectionTrend: [
        { month: 'Jan', collected: 850000, target: 900000 },
        { month: 'Feb', collected: 920000, target: 900000 },
      ],
      overdueStudents: [
        { name: 'Alex Brown', grade: 'Grade 3', amount: 25000, daysPastDue: 15 },
      ]
    }
  }

  private async generateComprehensiveReport(filters: StudentFilters): Promise<any> {
    // Combine all report types
    const attendance = await this.generateAttendanceReport(filters)
    const performance = await this.generatePerformanceReport(filters)
    const fees = await this.generateFeesReport(filters)

    return {
      attendance,
      performance,
      fees,
      overview: {
        reportDate: new Date(),
        academicYear: '2024-25',
        totalStudents: 225
      }
    }
  }

  private async generateCustomReport(report: ScheduledReport): Promise<any> {
    // Generate custom report based on template
    if (!report.template) {
      throw new Error('Custom report requires a template')
    }

    const data: any = {}
    
    for (const section of report.template.sections) {
      switch (section.type) {
        case 'kpi':
          data[section.id] = await this.generateKPIData(section.config)
          break
        case 'chart':
          data[section.id] = await this.generateChartData(section.config)
          break
        case 'table':
          data[section.id] = await this.generateTableData(section.config)
          break
      }
    }

    return data
  }

  private async generateKPIData(config: any): Promise<any> {
    // Mock KPI data generation
    return {
      totalStudents: 225,
      averageAttendance: 92.5,
      feeCollection: 85.0,
      performanceIndex: 88.2
    }
  }

  private async generateChartData(config: any): Promise<any> {
    // Mock chart data generation
    return [
      { label: 'Jan', value: 92 },
      { label: 'Feb', value: 88 },
      { label: 'Mar', value: 94 },
    ]
  }

  private async generateTableData(config: any): Promise<any> {
    // Mock table data generation
    return [
      { name: 'John Doe', grade: 'Grade 5', score: 95 },
      { name: 'Jane Smith', grade: 'Grade 4', score: 92 },
    ]
  }

  private async generateReportFile(data: any, format: string, template?: ReportTemplate): Promise<Buffer> {
    switch (format) {
      case 'pdf':
        return this.generatePDFReport(data, template)
      case 'excel':
        return this.generateExcelReport(data)
      case 'csv':
        return this.generateCSVReport(data)
      default:
        throw new Error(`Unsupported format: ${format}`)
    }
  }

  private async generatePDFReport(data: any, template?: ReportTemplate): Promise<Buffer> {
    // Mock PDF generation - in real implementation, use libraries like puppeteer or jsPDF
    const content = JSON.stringify(data, null, 2)
    return Buffer.from(content, 'utf-8')
  }

  private async generateExcelReport(data: any): Promise<Buffer> {
    // Mock Excel generation - in real implementation, use libraries like exceljs
    const content = JSON.stringify(data, null, 2)
    return Buffer.from(content, 'utf-8')
  }

  private async generateCSVReport(data: any): Promise<Buffer> {
    // Mock CSV generation
    const content = JSON.stringify(data, null, 2)
    return Buffer.from(content, 'utf-8')
  }

  private async uploadReportFile(fileData: Buffer, report: ScheduledReport): Promise<string> {
    // Mock file upload - in real implementation, upload to cloud storage
    const filename = `${report.name}_${format(new Date(), 'yyyy-MM-dd_HH-mm-ss')}.${report.format}`
    return `https://storage.example.com/reports/${filename}`
  }

  private async sendReportEmail(recipient: ReportRecipient, report: ScheduledReport, downloadUrl: string): Promise<void> {
    const subject = `${report.name} - ${format(new Date(), 'MMM dd, yyyy')}`
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Scheduled Report: ${report.name}</h2>
        <p>Dear ${recipient.name},</p>
        <p>Your scheduled report "${report.name}" has been generated and is ready for download.</p>
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Report Type:</strong> ${report.type}</p>
          <p><strong>Generated:</strong> ${format(new Date(), 'PPP')}</p>
          <p><strong>Format:</strong> ${report.format.toUpperCase()}</p>
        </div>
        <p>
          <a href="${downloadUrl}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Download Report
          </a>
        </p>
        <p>This link will expire in 7 days.</p>
        <p>Best regards,<br>School Management System</p>
      </div>
    `

    await notificationService.sendEmail(recipient.email, subject, htmlContent, '')
  }

  private async sendReportSMS(recipient: ReportRecipient, report: ScheduledReport, downloadUrl: string): Promise<void> {
    const message = `Your scheduled report "${report.name}" is ready. Download: ${downloadUrl}`
    // Note: SMS would need phone number - this is a simplified implementation
    console.log(`SMS to ${recipient.name}: ${message}`)
  }
}

// Export singleton instance
export const scheduledReportsService = new ScheduledReportsService()

// Cron job simulator for report execution
export class ReportScheduler {
  private intervalId?: NodeJS.Timeout

  start(): void {
    // Check for due reports every hour
    this.intervalId = setInterval(async () => {
      try {
        const dueReports = await scheduledReportsService.getDueReports()
        
        for (const report of dueReports) {
          console.log(`Executing scheduled report: ${report.name}`)
          await scheduledReportsService.executeReport(report.id)
        }
      } catch (error) {
        console.error('Error executing scheduled reports:', error)
      }
    }, 60 * 60 * 1000) // 1 hour
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = undefined
    }
  }
}

export const reportScheduler = new ReportScheduler()
