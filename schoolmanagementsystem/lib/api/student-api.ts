import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { 
  Student, 
  StudentFormData, 
  StudentFilters, 
  StudentAnalytics,
  StudentAccount,
  ParentAccount,
  AuditLog,
  BulkOperation 
} from '@/types/student'

// Base query with tenant support
const baseQuery = fetchBaseQuery({
  baseUrl: '/api/students',
  prepareHeaders: (headers, { getState }) => {
    // Add tenant ID from store
    const state = getState() as any
    const tenantId = state.auth?.tenant?.id
    if (tenantId) {
      headers.set('x-tenant-id', tenantId)
    }
    
    // Add auth token
    const token = state.auth?.user?.token
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    
    return headers
  },
})

export const studentApi = createApi({
  reducerPath: 'studentApi',
  baseQuery,
  tagTypes: ['Student', 'StudentAccount', 'ParentAccount', 'Analytics', 'AuditLog'],
  endpoints: (builder) => ({
    // Student CRUD operations
    getStudents: builder.query<{ students: Student[]; total: number }, StudentFilters>({
      query: (filters) => ({
        url: '',
        params: filters,
      }),
      providesTags: ['Student'],
    }),

    getStudent: builder.query<Student, string>({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'Student', id }],
    }),

    createStudent: builder.mutation<{ student: Student; accounts: { student: StudentAccount; parent: ParentAccount } }, StudentFormData>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Student', 'Analytics'],
    }),

    updateStudent: builder.mutation<Student, { id: string; data: Partial<StudentFormData> }>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Student', id }, 'Analytics'],
    }),

    deleteStudent: builder.mutation<void, string>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Student', 'Analytics'],
    }),

    // Account management
    generateStudentAccount: builder.mutation<StudentAccount, string>({
      query: (studentId) => ({
        url: `/${studentId}/account`,
        method: 'POST',
      }),
      invalidatesTags: ['StudentAccount'],
    }),

    generateParentAccount: builder.mutation<ParentAccount, { studentId: string; parentEmail: string }>({
      query: ({ studentId, parentEmail }) => ({
        url: `/${studentId}/parent-account`,
        method: 'POST',
        body: { parentEmail },
      }),
      invalidatesTags: ['ParentAccount'],
    }),

    resetPassword: builder.mutation<void, { accountType: 'student' | 'parent'; accountId: string }>({
      query: ({ accountType, accountId }) => ({
        url: `/accounts/${accountType}/${accountId}/reset-password`,
        method: 'POST',
      }),
    }),

    toggleTwoFactor: builder.mutation<{ secret?: string }, { accountType: 'student' | 'parent'; accountId: string; enable: boolean }>({
      query: ({ accountType, accountId, enable }) => ({
        url: `/accounts/${accountType}/${accountId}/2fa`,
        method: 'PUT',
        body: { enable },
      }),
    }),

    // Analytics and monitoring
    getStudentAnalytics: builder.query<StudentAnalytics, { dateRange?: { from: string; to: string } }>({
      query: (params) => ({
        url: '/analytics',
        params,
      }),
      providesTags: ['Analytics'],
    }),

    getAttendanceData: builder.query<any, { studentId?: string; dateRange: { from: string; to: string } }>({
      query: (params) => ({
        url: '/analytics/attendance',
        params,
      }),
    }),

    getPerformanceData: builder.query<any, { studentId?: string; subject?: string }>({
      query: (params) => ({
        url: '/analytics/performance',
        params,
      }),
    }),

    getFeeAnalytics: builder.query<any, { grade?: string; section?: string }>({
      query: (params) => ({
        url: '/analytics/fees',
        params,
      }),
    }),

    // Audit trail
    getAuditLogs: builder.query<{ logs: AuditLog[]; total: number }, { entityId?: string; entityType?: string; page?: number; limit?: number }>({
      query: (params) => ({
        url: '/audit-logs',
        params,
      }),
      providesTags: ['AuditLog'],
    }),

    // Bulk operations
    bulkUpdateStudents: builder.mutation<BulkOperation, { studentIds: string[]; updates: Partial<StudentFormData> }>({
      query: (data) => ({
        url: '/bulk/update',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Student', 'Analytics'],
    }),

    bulkDeleteStudents: builder.mutation<BulkOperation, string[]>({
      query: (studentIds) => ({
        url: '/bulk/delete',
        method: 'POST',
        body: { studentIds },
      }),
      invalidatesTags: ['Student', 'Analytics'],
    }),

    exportStudents: builder.mutation<{ downloadUrl: string }, { filters: StudentFilters; format: 'csv' | 'pdf' | 'excel' }>({
      query: (data) => ({
        url: '/export',
        method: 'POST',
        body: data,
      }),
    }),

    // Search and filtering
    searchStudents: builder.query<Student[], { query: string; filters?: Partial<StudentFilters> }>({
      query: (params) => ({
        url: '/search',
        params,
      }),
    }),

    getFilterOptions: builder.query<{
      grades: string[]
      sections: string[]
      tags: string[]
      academicYears: string[]
    }, void>({
      query: () => '/filter-options',
    }),

    // Notifications
    sendNotification: builder.mutation<void, {
      studentIds: string[]
      type: 'sms' | 'email' | 'push'
      template: string
      data: Record<string, any>
    }>({
      query: (data) => ({
        url: '/notifications/send',
        method: 'POST',
        body: data,
      }),
    }),

    // Document management
    uploadDocument: builder.mutation<{ url: string }, { studentId: string; file: File; type: string }>({
      query: ({ studentId, file, type }) => {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('type', type)
        
        return {
          url: `/${studentId}/documents`,
          method: 'POST',
          body: formData,
        }
      },
      invalidatesTags: (result, error, { studentId }) => [{ type: 'Student', id: studentId }],
    }),

    verifyDocument: builder.mutation<void, { studentId: string; documentId: string; verified: boolean }>({
      query: ({ studentId, documentId, verified }) => ({
        url: `/${studentId}/documents/${documentId}/verify`,
        method: 'PUT',
        body: { verified },
      }),
      invalidatesTags: (result, error, { studentId }) => [{ type: 'Student', id: studentId }],
    }),
  }),
})

export const {
  useGetStudentsQuery,
  useGetStudentQuery,
  useCreateStudentMutation,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
  useGenerateStudentAccountMutation,
  useGenerateParentAccountMutation,
  useResetPasswordMutation,
  useToggleTwoFactorMutation,
  useGetStudentAnalyticsQuery,
  useGetAttendanceDataQuery,
  useGetPerformanceDataQuery,
  useGetFeeAnalyticsQuery,
  useGetAuditLogsQuery,
  useBulkUpdateStudentsMutation,
  useBulkDeleteStudentsMutation,
  useExportStudentsMutation,
  useSearchStudentsQuery,
  useGetFilterOptionsQuery,
  useSendNotificationMutation,
  useUploadDocumentMutation,
  useVerifyDocumentMutation,
} = studentApi
