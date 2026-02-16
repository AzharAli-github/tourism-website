import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Vehicle {
  id: string
  name: string
  type: string
  image: string
  price: number
  pricePerDay: number
  seats: number
  transmission: string
  fuelType: string
  year: number
  rating: number
  reviews: number
  features: string[]
}

interface VehiclesState {
  items: Vehicle[]
  loading: boolean
  error: string | null
}

const initialState: VehiclesState = {
  items: [
    {
      id: '1',
      name: 'Toyota Fortuner',
      type: 'SUV',
      image: 'https://images.unsplash.com/photo-1606611013016-969c19d14319?auto=format&fit=crop&w=400&q=80',
      price: 8000,
      pricePerDay: 150,
      seats: 8,
      transmission: 'Automatic',
      fuelType: 'Diesel',
      year: 2023,
      rating: 4.8,
      reviews: 234,
      features: ['Air Conditioning', 'Power Steering', 'ABS', 'GPS Navigation'],
    },
    {
      id: '2',
      name: 'Suzuki Vitara',
      type: 'Compact SUV',
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=400&q=80',
      price: 5500,
      pricePerDay: 100,
      seats: 5,
      transmission: 'Manual',
      fuelType: 'Petrol',
      year: 2022,
      rating: 4.6,
      reviews: 189,
      features: ['Air Conditioning', 'Power Steering', 'USB Port'],
    },
    {
      id: '3',
      name: 'Hino Bus',
      type: 'Bus',
      image: 'https://images.unsplash.com/photo-1570125477646-ffa0ac90ba18?auto=format&fit=crop&w=400&q=80',
      price: 12000,
      pricePerDay: 250,
      seats: 50,
      transmission: 'Automatic',
      fuelType: 'Diesel',
      year: 2023,
      rating: 4.7,
      reviews: 156,
      features: ['Air Conditioning', 'Video System', 'WiFi', 'Power Steering'],
    },
    {
      id: '4',
      name: 'Honda Civic',
      type: 'Sedan',
      image: 'https://images.unsplash.com/photo-1590362891990-f8ddb41d3351?auto=format&fit=crop&w=400&q=80',
      price: 3500,
      pricePerDay: 70,
      seats: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol',
      year: 2023,
      rating: 4.5,
      reviews: 267,
      features: ['Air Conditioning', 'Power Windows', 'Central Locking'],
    },
    {
      id: '5',
      name: 'Isuzu Pickup',
      type: 'Pickup Truck',
      image: 'https://images.unsplash.com/photo-1533473359331-35a4f1ad765e?auto=format&fit=crop&w=400&q=80',
      price: 4500,
      pricePerDay: 85,
      seats: 6,
      transmission: 'Manual',
      fuelType: 'Diesel',
      year: 2022,
      rating: 4.4,
      reviews: 145,
      features: ['Power Steering', 'Cargo Space', 'Durable Body'],
    },
    {
      id: '6',
      name: 'Toyota Hiace',
      type: 'Minivan',
      image: 'https://images.unsplash.com/photo-1581731621558-c1cea5db9b0b?auto=format&fit=crop&w=400&q=80',
      price: 6500,
      pricePerDay: 120,
      seats: 15,
      transmission: 'Automatic',
      fuelType: 'Diesel',
      year: 2023,
      rating: 4.7,
      reviews: 198,
      features: ['Air Conditioning', 'Comfortable Seating', 'Power Steering', 'Large Space'],
    },
  ],
  loading: false,
  error: null,
}

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {
    setVehicles: (state, action: PayloadAction<Vehicle[]>) => {
      state.items = action.payload
    },
    addVehicle: (state, action: PayloadAction<Vehicle>) => {
      state.items.push(action.payload)
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setVehicles, addVehicle, setLoading, setError } = vehiclesSlice.actions
export default vehiclesSlice.reducer
