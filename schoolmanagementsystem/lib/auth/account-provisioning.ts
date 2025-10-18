import crypto from 'crypto'
import { StudentAccount, ParentAccount } from '@/types/student'

export interface PasswordPolicy {
  minLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumbers: boolean
  requireSpecialChars: boolean
  preventCommonPasswords: boolean
}

export interface AccountCredentials {
  loginId: string
  password: string
  temporaryPassword: boolean
}

export interface NotificationData {
  studentName: string
  loginId: string
  password: string
  schoolName: string
  portalUrl: string
  resetUrl: string
}

const DEFAULT_PASSWORD_POLICY: PasswordPolicy = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  preventCommonPasswords: true,
}

const COMMON_PASSWORDS = [
  'password', '123456', '123456789', 'qwerty', 'abc123', 
  'password123', 'admin', 'letmein', 'welcome', 'monkey'
]

export class AccountProvisioningService {
  private passwordPolicy: PasswordPolicy

  constructor(passwordPolicy: PasswordPolicy = DEFAULT_PASSWORD_POLICY) {
    this.passwordPolicy = passwordPolicy
  }

  /**
   * Generate a secure random password based on policy
   */
  generateSecurePassword(): string {
    const length = Math.max(this.passwordPolicy.minLength, 12)
    let charset = ''
    let password = ''

    // Build character set based on policy
    if (this.passwordPolicy.requireLowercase) {
      charset += 'abcdefghijklmnopqrstuvwxyz'
    }
    if (this.passwordPolicy.requireUppercase) {
      charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    }
    if (this.passwordPolicy.requireNumbers) {
      charset += '0123456789'
    }
    if (this.passwordPolicy.requireSpecialChars) {
      charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    }

    // Ensure at least one character from each required set
    if (this.passwordPolicy.requireLowercase) {
      password += this.getRandomChar('abcdefghijklmnopqrstuvwxyz')
    }
    if (this.passwordPolicy.requireUppercase) {
      password += this.getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    }
    if (this.passwordPolicy.requireNumbers) {
      password += this.getRandomChar('0123456789')
    }
    if (this.passwordPolicy.requireSpecialChars) {
      password += this.getRandomChar('!@#$%^&*()_+-=[]{}|;:,.<>?')
    }

    // Fill remaining length with random characters
    for (let i = password.length; i < length; i++) {
      password += this.getRandomChar(charset)
    }

    // Shuffle the password
    return this.shuffleString(password)
  }

  /**
   * Generate unique login ID for student
   */
  generateStudentLoginId(firstName: string, lastName: string, admissionNumber: string): string {
    const cleanFirstName = firstName.toLowerCase().replace(/[^a-z]/g, '')
    const cleanLastName = lastName.toLowerCase().replace(/[^a-z]/g, '')
    const cleanAdmissionNumber = admissionNumber.replace(/[^a-z0-9]/gi, '')
    
    return `${cleanFirstName}.${cleanLastName}.${cleanAdmissionNumber}`.toLowerCase()
  }

  /**
   * Generate unique login ID for parent
   */
  generateParentLoginId(guardianEmail: string, studentId: string): string {
    const emailPrefix = guardianEmail.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '')
    const shortStudentId = studentId.slice(-6)
    
    return `parent.${emailPrefix}.${shortStudentId}`.toLowerCase()
  }

  /**
   * Hash password securely
   */
  async hashPassword(password: string): Promise<string> {
    const salt = crypto.randomBytes(16).toString('hex')
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex')
    return `${salt}:${hash}`
  }

  /**
   * Verify password against hash
   */
  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    const [salt, hash] = hashedPassword.split(':')
    const verifyHash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex')
    return hash === verifyHash
  }

  /**
   * Validate password against policy
   */
  validatePassword(password: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    if (password.length < this.passwordPolicy.minLength) {
      errors.push(`Password must be at least ${this.passwordPolicy.minLength} characters long`)
    }

    if (this.passwordPolicy.requireUppercase && !/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter')
    }

    if (this.passwordPolicy.requireLowercase && !/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter')
    }

    if (this.passwordPolicy.requireNumbers && !/\d/.test(password)) {
      errors.push('Password must contain at least one number')
    }

    if (this.passwordPolicy.requireSpecialChars && !/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
      errors.push('Password must contain at least one special character')
    }

    if (this.passwordPolicy.preventCommonPasswords && COMMON_PASSWORDS.includes(password.toLowerCase())) {
      errors.push('Password is too common, please choose a different one')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  /**
   * Generate password reset token
   */
  generateResetToken(): { token: string; expiry: Date } {
    const token = crypto.randomBytes(32).toString('hex')
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
    
    return { token, expiry }
  }

  /**
   * Generate 2FA secret
   */
  generate2FASecret(): string {
    return crypto.randomBytes(20).toString('base32')
  }

  /**
   * Create student account with secure credentials
   */
  async createStudentAccount(
    studentId: string,
    firstName: string,
    lastName: string,
    admissionNumber: string
  ): Promise<{ account: StudentAccount; credentials: AccountCredentials }> {
    const loginId = this.generateStudentLoginId(firstName, lastName, admissionNumber)
    const password = this.generateSecurePassword()
    const hashedPassword = await this.hashPassword(password)

    const account: StudentAccount = {
      studentId,
      loginId,
      password: hashedPassword,
      isActive: true,
      loginAttempts: 0,
      twoFactorEnabled: false,
    }

    const credentials: AccountCredentials = {
      loginId,
      password,
      temporaryPassword: true,
    }

    return { account, credentials }
  }

  /**
   * Create parent account with secure credentials
   */
  async createParentAccount(
    parentId: string,
    studentIds: string[],
    guardianEmail: string
  ): Promise<{ account: ParentAccount; credentials: AccountCredentials }> {
    const loginId = this.generateParentLoginId(guardianEmail, studentIds[0])
    const password = this.generateSecurePassword()
    const hashedPassword = await this.hashPassword(password)

    const account: ParentAccount = {
      parentId,
      studentIds,
      loginId,
      password: hashedPassword,
      isActive: true,
      loginAttempts: 0,
      twoFactorEnabled: false,
    }

    const credentials: AccountCredentials = {
      loginId,
      password,
      temporaryPassword: true,
    }

    return { account, credentials }
  }

  private getRandomChar(charset: string): string {
    return charset.charAt(Math.floor(Math.random() * charset.length))
  }

  private shuffleString(str: string): string {
    return str.split('').sort(() => Math.random() - 0.5).join('')
  }
}

/**
 * Notification service for sending credentials
 */
export class NotificationService {
  /**
   * Send SMS notification with credentials
   */
  async sendSMS(phone: string, message: string): Promise<boolean> {
    try {
      // Integration with SMS service (Twilio, AWS SNS, etc.)
      console.log(`SMS to ${phone}: ${message}`)
      return true
    } catch (error) {
      console.error('Failed to send SMS:', error)
      return false
    }
  }

  /**
   * Send email notification with credentials
   */
  async sendEmail(
    to: string,
    subject: string,
    htmlContent: string,
    textContent: string
  ): Promise<boolean> {
    try {
      // Integration with email service (SendGrid, AWS SES, etc.)
      console.log(`Email to ${to}: ${subject}`)
      return true
    } catch (error) {
      console.error('Failed to send email:', error)
      return false
    }
  }

  /**
   * Send student credentials via email and SMS
   */
  async sendStudentCredentials(
    email: string,
    phone: string,
    data: NotificationData
  ): Promise<{ emailSent: boolean; smsSent: boolean }> {
    const emailTemplate = this.getStudentEmailTemplate(data)
    const smsTemplate = this.getStudentSMSTemplate(data)

    const [emailSent, smsSent] = await Promise.all([
      this.sendEmail(email, 'Student Portal Login Credentials', emailTemplate, ''),
      this.sendSMS(phone, smsTemplate)
    ])

    return { emailSent, smsSent }
  }

  /**
   * Send parent credentials via email and SMS
   */
  async sendParentCredentials(
    email: string,
    phone: string,
    data: NotificationData
  ): Promise<{ emailSent: boolean; smsSent: boolean }> {
    const emailTemplate = this.getParentEmailTemplate(data)
    const smsTemplate = this.getParentSMSTemplate(data)

    const [emailSent, smsSent] = await Promise.all([
      this.sendEmail(email, 'Parent Portal Login Credentials', emailTemplate, ''),
      this.sendSMS(phone, smsTemplate)
    ])

    return { emailSent, smsSent }
  }

  private getStudentEmailTemplate(data: NotificationData): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Welcome to ${data.schoolName} Student Portal</h2>
        
        <p>Dear ${data.studentName},</p>
        
        <p>Your student portal account has been created successfully. Please use the following credentials to log in:</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Login ID:</strong> ${data.loginId}</p>
          <p><strong>Temporary Password:</strong> ${data.password}</p>
          <p><strong>Portal URL:</strong> <a href="${data.portalUrl}">${data.portalUrl}</a></p>
        </div>
        
        <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Important Security Notice:</strong></p>
          <ul>
            <li>This is a temporary password. You will be required to change it on first login.</li>
            <li>Do not share your login credentials with anyone.</li>
            <li>Enable two-factor authentication for enhanced security.</li>
          </ul>
        </div>
        
        <p>If you have any issues accessing your account, please contact the school administration.</p>
        
        <p>Best regards,<br>${data.schoolName} Administration</p>
      </div>
    `
  }

  private getParentEmailTemplate(data: NotificationData): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Welcome to ${data.schoolName} Parent Portal</h2>
        
        <p>Dear Parent/Guardian,</p>
        
        <p>Your parent portal account has been created to monitor ${data.studentName}'s academic progress. Please use the following credentials to log in:</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Login ID:</strong> ${data.loginId}</p>
          <p><strong>Temporary Password:</strong> ${data.password}</p>
          <p><strong>Portal URL:</strong> <a href="${data.portalUrl}">${data.portalUrl}</a></p>
        </div>
        
        <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Important Security Notice:</strong></p>
          <ul>
            <li>This is a temporary password. You will be required to change it on first login.</li>
            <li>Do not share your login credentials with anyone.</li>
            <li>We recommend enabling two-factor authentication for enhanced security.</li>
          </ul>
        </div>
        
        <p>Through the parent portal, you can:</p>
        <ul>
          <li>View your child's attendance records</li>
          <li>Check academic performance and grades</li>
          <li>Monitor assignment submissions</li>
          <li>Receive important notifications</li>
          <li>Communicate with teachers</li>
        </ul>
        
        <p>If you have any issues accessing your account, please contact the school administration.</p>
        
        <p>Best regards,<br>${data.schoolName} Administration</p>
      </div>
    `
  }

  private getStudentSMSTemplate(data: NotificationData): string {
    return `${data.schoolName}: Your student portal login - ID: ${data.loginId}, Password: ${data.password}. Change password on first login. Portal: ${data.portalUrl}`
  }

  private getParentSMSTemplate(data: NotificationData): string {
    return `${data.schoolName}: Your parent portal login for ${data.studentName} - ID: ${data.loginId}, Password: ${data.password}. Portal: ${data.portalUrl}`
  }
}

// Export singleton instances
export const accountProvisioning = new AccountProvisioningService()
export const notificationService = new NotificationService()
