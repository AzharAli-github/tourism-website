import { configureStore } from '@reduxjs/toolkit'
import adventuresReducer from '@/lib/slices/adventuresSlice'
import vehiclesReducer from '@/lib/slices/vehiclesSlice'
import bookingsReducer from '@/lib/slices/bookingsSlice'
import filtersReducer from '@/lib/slices/filtersSlice'

export const store = configureStore({
  reducer: {
    adventures: adventuresReducer,
    vehicles: vehiclesReducer,
    bookings: bookingsReducer,
    filters: filtersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
