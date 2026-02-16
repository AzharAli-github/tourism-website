import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Booking {
  id: string
  type: 'adventure' | 'vehicle'
  itemId: string
  itemName: string
  quantity: number
  startDate: string
  endDate: string
  totalPrice: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  customerName: string
  customerEmail: string
  customerPhone: string
}

interface BookingsState {
  items: Booking[]
  cart: Booking[]
  loading: boolean
  error: string | null
}

const initialState: BookingsState = {
  items: [],
  cart: [],
  loading: false,
  error: null,
}

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Booking>) => {
      const existingItem = state.cart.find((item) => item.itemId === action.payload.itemId)
      if (existingItem) {
        existingItem.quantity += action.payload.quantity
        existingItem.totalPrice = existingItem.quantity * (existingItem.totalPrice / existingItem.quantity)
      } else {
        state.cart.push(action.payload)
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter((item) => item.itemId !== action.payload)
    },
    clearCart: (state) => {
      state.cart = []
    },
    updateCart: (state, action: PayloadAction<Booking>) => {
      const index = state.cart.findIndex((item) => item.itemId === action.payload.itemId)
      if (index !== -1) {
        state.cart[index] = action.payload
      }
    },
    createBooking: (state, action: PayloadAction<Booking>) => {
      state.items.push(action.payload)
    },
    setBookings: (state, action: PayloadAction<Booking[]>) => {
      state.items = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  clearCart,
  updateCart,
  createBooking,
  setBookings,
  setLoading,
  setError,
} = bookingsSlice.actions

export default bookingsSlice.reducer
