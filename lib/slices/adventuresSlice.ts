import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Adventure {
  id: string
  title: string
  description: string
  image: string
  price: number
  duration: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  location: string
  rating: number
  reviews: number
  category: string
}

interface AdventuresState {
  items: Adventure[]
  loading: boolean
  error: string | null
}

const initialState: AdventuresState = {
  items: [
    {
      id: '1',
      title: 'Mountain Hiking Experience',
      description: 'Experience breathtaking mountain views and pristine nature',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      price: 2500,
      duration: '3 Days',
      difficulty: 'Hard',
      location: 'Northern Mountains',
      rating: 4.8,
      reviews: 145,
      category: 'Adventure',
    },
    {
      id: '2',
      title: 'Lake Paradise Tour',
      description: 'Explore crystal clear lakes and scenic valleys',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      price: 1800,
      duration: '2 Days',
      difficulty: 'Easy',
      location: 'Alpine Valley',
      rating: 4.9,
      reviews: 203,
      category: 'Nature',
    },
    {
      id: '3',
      title: 'Jungle Trek Adventure',
      description: 'Navigate through dense forests and discover hidden waterfalls',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80',
      price: 2200,
      duration: '4 Days',
      difficulty: 'Hard',
      location: 'Dense Jungle Region',
      rating: 4.7,
      reviews: 98,
      category: 'Adventure',
    },
    {
      id: '4',
      title: 'Valley Exploration',
      description: 'Discover picturesque valleys and local villages',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80',
      price: 1500,
      duration: '2 Days',
      difficulty: 'Easy',
      location: 'Green Valley',
      rating: 4.6,
      reviews: 156,
      category: 'Cultural',
    },
    {
      id: '5',
      title: 'Peak Summit Challenge',
      description: 'Climb to the highest peaks and witness stunning sunrises',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      price: 3500,
      duration: '5 Days',
      difficulty: 'Hard',
      location: 'High Mountains',
      rating: 4.9,
      reviews: 127,
      category: 'Adventure',
    },
    {
      id: '6',
      title: 'Desert Safari Experience',
      description: 'Experience the beauty of sand dunes and desert wildlife',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80',
      price: 1900,
      duration: '3 Days',
      difficulty: 'Medium',
      location: 'Golden Desert',
      rating: 4.5,
      reviews: 178,
      category: 'Safari',
    },
  ],
  loading: false,
  error: null,
}

const adventuresSlice = createSlice({
  name: 'adventures',
  initialState,
  reducers: {
    setAdventures: (state, action: PayloadAction<Adventure[]>) => {
      state.items = action.payload
    },
    addAdventure: (state, action: PayloadAction<Adventure>) => {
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

export const { setAdventures, addAdventure, setLoading, setError } = adventuresSlice.actions
export default adventuresSlice.reducer
