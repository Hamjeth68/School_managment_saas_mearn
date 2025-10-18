import { configureStore } from '@reduxjs/toolkit'
import { studentApi } from '../api/student-api'
import authReducer from './auth-slice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [studentApi.reducerPath]: studentApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [studentApi.util.getRunningQueriesThunk.type],
      },
    }).concat(studentApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
