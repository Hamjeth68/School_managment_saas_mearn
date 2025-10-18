import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  AcademicCalendarEvent, 
  CurriculumUnit, 
  GradeEntry, 
  Subject,
  Class 
} from '@/types/academic';

export const academicApi = createApi({
  reducerPath: 'academicApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/academic',
    prepareHeaders: (headers, { getState }) => {
      // Add auth token if available
      const token = (getState() as any).auth?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Grade', 'Curriculum', 'CalendarEvent', 'Subject', 'Class'],
  endpoints: (builder) => ({
    // Gradebook endpoints
    getGrades: builder.query<GradeEntry[], { classId?: string; subjectId?: string }>({
      query: (params) => ({
        url: '/grades',
        params,
      }),
      providesTags: ['Grade'],
    }),
    updateGrade: builder.mutation<GradeEntry, Partial<GradeEntry> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/grades/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['Grade'],
    }),
    createGrade: builder.mutation<GradeEntry, Omit<GradeEntry, 'id'>>({
      query: (newGrade) => ({
        url: '/grades',
        method: 'POST',
        body: newGrade,
      }),
      invalidatesTags: ['Grade'],
    }),
    deleteGrade: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/grades/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Grade'],
    }),
    bulkUpdateGrades: builder.mutation<GradeEntry[], GradeEntry[]>({
      query: (grades) => ({
        url: '/grades/bulk',
        method: 'PUT',
        body: { grades },
      }),
      invalidatesTags: ['Grade'],
    }),

    // Curriculum endpoints
    getCurriculumUnits: builder.query<CurriculumUnit[], { subjectId?: string; gradeLevel?: string }>({
      query: (params) => ({
        url: '/curriculum',
        params,
      }),
      providesTags: ['Curriculum'],
    }),
    updateCurriculumUnit: builder.mutation<CurriculumUnit, Partial<CurriculumUnit> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/curriculum/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['Curriculum'],
    }),
    createCurriculumUnit: builder.mutation<CurriculumUnit, Omit<CurriculumUnit, 'id'>>({
      query: (newUnit) => ({
        url: '/curriculum',
        method: 'POST',
        body: newUnit,
      }),
      invalidatesTags: ['Curriculum'],
    }),
    deleteCurriculumUnit: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/curriculum/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Curriculum'],
    }),

    // Academic Calendar endpoints
    getCalendarEvents: builder.query<AcademicCalendarEvent[], { startDate?: string; endDate?: string }>({
      query: (params) => ({
        url: '/calendar/events',
        params,
      }),
      providesTags: ['CalendarEvent'],
    }),
    createCalendarEvent: builder.mutation<AcademicCalendarEvent, Omit<AcademicCalendarEvent, 'id'>>({
      query: (newEvent) => ({
        url: '/calendar/events',
        method: 'POST',
        body: newEvent,
      }),
      invalidatesTags: ['CalendarEvent'],
    }),
    updateCalendarEvent: builder.mutation<AcademicCalendarEvent, Partial<AcademicCalendarEvent> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/calendar/events/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['CalendarEvent'],
    }),
    deleteCalendarEvent: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/calendar/events/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['CalendarEvent'],
    }),

    // Subject management
    getSubjects: builder.query<Subject[], void>({
      query: () => '/subjects',
      providesTags: ['Subject'],
    }),
    createSubject: builder.mutation<Subject, Omit<Subject, 'id'>>({
      query: (newSubject) => ({
        url: '/subjects',
        method: 'POST',
        body: newSubject,
      }),
      invalidatesTags: ['Subject'],
    }),
    updateSubject: builder.mutation<Subject, Partial<Subject> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/subjects/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['Subject'],
    }),

    // Class management
    getClasses: builder.query<Class[], void>({
      query: () => '/classes',
      providesTags: ['Class'],
    }),
    createClass: builder.mutation<Class, Omit<Class, 'id'>>({
      query: (newClass) => ({
        url: '/classes',
        method: 'POST',
        body: newClass,
      }),
      invalidatesTags: ['Class'],
    }),
    updateClass: builder.mutation<Class, Partial<Class> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/classes/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['Class'],
    }),

    // Academic analytics
    getGradeAnalytics: builder.query<{
      distribution: { grade: string; count: number; percentage: number }[];
      subjectPerformance: { subject: string; average: number; trend: string }[];
      classPerformance: { className: string; average: number; studentCount: number }[];
    }, { timeRange?: string; classId?: string }>({
      query: (params) => ({
        url: '/analytics/grades',
        params,
      }),
    }),
    getCurriculumProgress: builder.query<{
      overall: number;
      bySubject: { subject: string; progress: number; unitsCompleted: number; totalUnits: number }[];
      upcomingDeadlines: { title: string; date: string; subject: string }[];
    }, void>({
      query: () => '/analytics/curriculum',
    }),
  }),
});

export const {
  useGetGradesQuery,
  useUpdateGradeMutation,
  useCreateGradeMutation,
  useDeleteGradeMutation,
  useBulkUpdateGradesMutation,
  useGetCurriculumUnitsQuery,
  useUpdateCurriculumUnitMutation,
  useCreateCurriculumUnitMutation,
  useDeleteCurriculumUnitMutation,
  useGetCalendarEventsQuery,
  useCreateCalendarEventMutation,
  useUpdateCalendarEventMutation,
  useDeleteCalendarEventMutation,
  useGetSubjectsQuery,
  useCreateSubjectMutation,
  useUpdateSubjectMutation,
  useGetClassesQuery,
  useCreateClassMutation,
  useUpdateClassMutation,
  useGetGradeAnalyticsQuery,
  useGetCurriculumProgressQuery,
} = academicApi;
