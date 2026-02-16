'use client'

import { motion } from 'framer-motion'
import { Star, MapPin, Clock, Zap } from 'lucide-react'
import { Adventure } from '@/lib/slices/adventuresSlice'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/lib/slices/bookingsSlice'
import { Button } from '@/components/ui/button'

interface AdventureCardProps {
  adventure: Adventure
}

export default function AdventureCard({ adventure }: AdventureCardProps) {
  const dispatch = useDispatch()

  const handleBooking = () => {
    dispatch(
      addToCart({
        id: adventure.id,
        type: 'adventure',
        itemId: adventure.id,
        itemName: adventure.title,
        quantity: 1,
        startDate: '',
        endDate: '',
        totalPrice: adventure.price,
        status: 'pending',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
      })
    )
  }

  const difficultyColor = {
    Easy: 'text-green-600 bg-green-100',
    Medium: 'text-yellow-600 bg-yellow-100',
    Hard: 'text-red-600 bg-red-100',
  }

  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
      className="bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={adventure.image || "/placeholder.svg"}
          alt={adventure.title}
          className="w-full h-full object-cover"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/50 flex items-center justify-center"
        >
          <Button className="bg-primary text-white hover:bg-primary/90">
            View Details
          </Button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
          {adventure.title}
        </h3>

        {/* Description */}
        <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
          {adventure.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-foreground/70">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{adventure.location}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/70">
            <Clock className="w-4 h-4 text-primary" />
            <span>{adventure.duration}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(adventure.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-foreground/70">
            {adventure.rating} ({adventure.reviews} reviews)
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">
              ₨{adventure.price.toLocaleString()}
            </p>
            <p className="text-xs text-foreground/60">per person</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBooking}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-semibold transition-all"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
