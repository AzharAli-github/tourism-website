import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Filters {
  searchQuery: string
  selectedCategory: string | null
  selectedDifficulty: string | null
  priceRange: [number, number]
  selectedLocation: string | null
  sortBy: 'price-low' | 'price-high' | 'rating' | 'newest'
}

interface FiltersState {
  adventure: Filters
  vehicle: Filters
}

const initialAdventureFilters: Filters = {
  searchQuery: '',
  selectedCategory: null,
  selectedDifficulty: null,
  priceRange: [0, 5000],
  selectedLocation: null,
  sortBy: 'newest',
}

const initialVehicleFilters: Filters = {
  searchQuery: '',
  selectedCategory: null,
  selectedDifficulty: null,
  priceRange: [0, 15000],
  selectedLocation: null,
  sortBy: 'price-low',
}

const initialState: FiltersState = {
  adventure: initialAdventureFilters,
  vehicle: initialVehicleFilters,
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; query: string }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.searchQuery = action.payload.query
      } else {
        state.vehicle.searchQuery = action.payload.query
      }
    },
    setCategory: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; category: string | null }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.selectedCategory = action.payload.category
      } else {
        state.vehicle.selectedCategory = action.payload.category
      }
    },
    setDifficulty: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; difficulty: string | null }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.selectedDifficulty = action.payload.difficulty
      }
    },
    setPriceRange: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; range: [number, number] }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.priceRange = action.payload.range
      } else {
        state.vehicle.priceRange = action.payload.range
      }
    },
    setLocation: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; location: string | null }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.selectedLocation = action.payload.location
      } else {
        state.vehicle.selectedLocation = action.payload.location
      }
    },
    setSortBy: (state, action: PayloadAction<{ type: 'adventure' | 'vehicle'; sortBy: 'price-low' | 'price-high' | 'rating' | 'newest' }>) => {
      if (action.payload.type === 'adventure') {
        state.adventure.sortBy = action.payload.sortBy
      } else {
        state.vehicle.sortBy = action.payload.sortBy
      }
    },
    resetFilters: (state, action: PayloadAction<'adventure' | 'vehicle'>) => {
      if (action.payload === 'adventure') {
        state.adventure = initialAdventureFilters
      } else {
        state.vehicle = initialVehicleFilters
      }
    },
  },
})

export const {
  setSearchQuery,
  setCategory,
  setDifficulty,
  setPriceRange,
  setLocation,
  setSortBy,
  resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer
