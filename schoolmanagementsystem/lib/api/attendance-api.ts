import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  AttendanceRecord, 
  ClassAttendance, 
  AttendanceStats 
} from '@/types/attendance';

export const attendanceApi = createApi({
  reducerPath: 'attendanceApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/attendance',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Attendance', 'AttendanceRecord', 'BiometricDevice', 'Notification'],
  endpoints: (builder) => ({
    // Real-time attendance endpoints
    getAttendanceRecords: builder.query<AttendanceRecord[], { 
      classId?: string; 
      date?: string; 
      studentId?: string 
    }>({
      query: (params) => ({
        url: '/records',
        params,
      }),
      providesTags: ['AttendanceRecord'],
      // Enable real-time updates
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL}/attendance`);
        
        try {
          await cacheDataLoaded;
          
          ws.addEventListener('message', (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'ATTENDANCE_UPDATE') {
              updateCachedData((draft) => {
                const index = draft.findIndex(record => record.id === data.record.id);
                if (index >= 0) {
                  draft[index] = data.record;
                } else {
                  draft.push(data.record);
                }
              });
            }
          });
        } catch {
          // Handle connection errors
        }
        
        await cacheEntryRemoved;
        ws.close();
      },
    }),

    markAttendance: builder.mutation<AttendanceRecord[], {
      classId: string;
      date: string;
      records: Omit<AttendanceRecord, 'id' | 'markedBy' | 'markedAt'>[];
    }>({
      query: ({ classId, date, records }) => ({
        url: '/mark',
        method: 'POST',
        body: { classId, date, records },
      }),
      invalidatesTags: ['AttendanceRecord', 'Attendance'],
    }),

    updateAttendanceRecord: builder.mutation<AttendanceRecord, {
      id: string;
      updates: Partial<AttendanceRecord>;
    }>({
      query: ({ id, updates }) => ({
        url: `/records/${id}`,
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: ['AttendanceRecord'],
    }),

    // QR Code attendance
    generateQRCode: builder.mutation<{ qrCode: string; sessionId: string }, {
      classId: string;
      date: string;
      location?: { lat: number; lng: number };
    }>({
      query: (data) => ({
        url: '/qr/generate',
        method: 'POST',
        body: data,
      }),
    }),

    scanQRAttendance: builder.mutation<AttendanceRecord, {
      sessionId: string;
      studentId: string;
      location?: { lat: number; lng: number };
    }>({
      query: (data) => ({
        url: '/qr/scan',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['AttendanceRecord'],
    }),

    // Biometric attendance
    getBiometricDevices: builder.query<{
      id: string;
      name: string;
      type: 'fingerprint' | 'face' | 'iris' | 'palm';
      status: 'online' | 'offline' | 'scanning' | 'error';
      location: string;
      lastActivity: string;
      enrolledUsers: number;
      accuracy: number;
    }[], void>({
      query: () => '/biometric/devices',
      providesTags: ['BiometricDevice'],
    }),

    processBiometricScan: builder.mutation<AttendanceRecord, {
      deviceId: string;
      biometricData: string;
      scanType: 'fingerprint' | 'face' | 'iris' | 'palm';
      timestamp: string;
    }>({
      query: (data) => ({
        url: '/biometric/scan',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['AttendanceRecord'],
    }),

    enrollBiometric: builder.mutation<{ success: boolean }, {
      studentId: string;
      deviceId: string;
      biometricData: string;
      scanType: 'fingerprint' | 'face' | 'iris' | 'palm';
    }>({
      query: (data) => ({
        url: '/biometric/enroll',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BiometricDevice'],
    }),

    // Real-time sync
    getSyncStatus: builder.query<{
      isConnected: boolean;
      lastSync: string;
      pendingRecords: number;
      syncInProgress: boolean;
      deviceStatus: 'online' | 'offline' | 'syncing';
    }, void>({
      query: () => '/sync/status',
      // Poll every 30 seconds for sync status
      pollingInterval: 30000,
    }),

    forceSyncAttendance: builder.mutation<{ success: boolean; recordsSynced: number }, void>({
      query: () => ({
        url: '/sync/force',
        method: 'POST',
      }),
    }),

    // Parent notifications
    getNotificationRules: builder.query<{
      id: string;
      name: string;
      trigger: 'absent' | 'late' | 'early_dismissal' | 'pattern';
      enabled: boolean;
      channels: ('email' | 'sms' | 'app' | 'call')[];
      delay: number;
      conditions: Record<string, any>;
    }[], void>({
      query: () => '/notifications/rules',
      providesTags: ['Notification'],
    }),

    createNotificationRule: builder.mutation<{ id: string }, {
      name: string;
      trigger: 'absent' | 'late' | 'early_dismissal' | 'pattern';
      channels: ('email' | 'sms' | 'app' | 'call')[];
      delay: number;
      conditions: Record<string, any>;
    }>({
      query: (rule) => ({
        url: '/notifications/rules',
        method: 'POST',
        body: rule,
      }),
      invalidatesTags: ['Notification'],
    }),

    updateNotificationRule: builder.mutation<{ success: boolean }, {
      id: string;
      updates: Partial<{
        name: string;
        enabled: boolean;
        channels: ('email' | 'sms' | 'app' | 'call')[];
        delay: number;
        conditions: Record<string, any>;
      }>;
    }>({
      query: ({ id, updates }) => ({
        url: `/notifications/rules/${id}`,
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: ['Notification'],
    }),

    sendTestNotification: builder.mutation<{ success: boolean }, {
      recipient: string;
      channel: 'email' | 'sms' | 'app' | 'call';
      message: string;
    }>({
      query: (data) => ({
        url: '/notifications/test',
        method: 'POST',
        body: data,
      }),
    }),

    getNotificationHistory: builder.query<{
      id: string;
      studentId: string;
      studentName: string;
      parentName: string;
      type: 'absent' | 'late' | 'early_dismissal' | 'pattern';
      channel: 'email' | 'sms' | 'app' | 'call';
      status: 'sent' | 'delivered' | 'read' | 'failed';
      timestamp: string;
      message: string;
    }[], { limit?: number; offset?: number }>({
      query: (params) => ({
        url: '/notifications/history',
        params,
      }),
    }),

    // Analytics and reports
    getAttendanceStats: builder.query<AttendanceStats[], {
      classId?: string;
      studentId?: string;
      startDate?: string;
      endDate?: string;
    }>({
      query: (params) => ({
        url: '/analytics/stats',
        params,
      }),
    }),

    getAttendanceReports: builder.query<{
      dailyReport: { date: string; present: number; absent: number; late: number; total: number }[];
      classReport: { className: string; averageAttendance: number; totalStudents: number }[];
      studentReport: { studentId: string; studentName: string; attendancePercentage: number; totalDays: number }[];
    }, {
      type: 'daily' | 'weekly' | 'monthly';
      startDate: string;
      endDate: string;
      classId?: string;
    }>({
      query: (params) => ({
        url: '/reports',
        params,
      }),
    }),

    // Bulk operations
    bulkMarkAttendance: builder.mutation<{ success: boolean; recordsProcessed: number }, {
      attendanceData: {
        classId: string;
        date: string;
        records: Omit<AttendanceRecord, 'id' | 'markedBy' | 'markedAt'>[];
      }[];
    }>({
      query: (data) => ({
        url: '/bulk/mark',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['AttendanceRecord', 'Attendance'],
    }),

    exportAttendanceData: builder.mutation<{ downloadUrl: string }, {
      format: 'csv' | 'xlsx' | 'pdf';
      filters: {
        classId?: string;
        startDate: string;
        endDate: string;
        includeStats?: boolean;
      };
    }>({
      query: (params) => ({
        url: '/export',
        method: 'POST',
        body: params,
      }),
    }),

    importAttendanceData: builder.mutation<{ success: boolean; recordsImported: number }, {
      file: File;
      format: 'csv' | 'xlsx';
      classId: string;
    }>({
      query: ({ file, format, classId }) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('format', format);
        formData.append('classId', classId);
        
        return {
          url: '/import',
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['AttendanceRecord', 'Attendance'],
    }),
  }),
});

export const {
  useGetAttendanceRecordsQuery,
  useMarkAttendanceMutation,
  useUpdateAttendanceRecordMutation,
  useGenerateQRCodeMutation,
  useScanQRAttendanceMutation,
  useGetBiometricDevicesQuery,
  useProcessBiometricScanMutation,
  useEnrollBiometricMutation,
  useGetSyncStatusQuery,
  useForceSyncAttendanceMutation,
  useGetNotificationRulesQuery,
  useCreateNotificationRuleMutation,
  useUpdateNotificationRuleMutation,
  useSendTestNotificationMutation,
  useGetNotificationHistoryQuery,
  useGetAttendanceStatsQuery,
  useGetAttendanceReportsQuery,
  useBulkMarkAttendanceMutation,
  useExportAttendanceDataMutation,
  useImportAttendanceDataMutation,
} = attendanceApi;
