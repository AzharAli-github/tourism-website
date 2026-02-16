'use client'

import { motion } from 'framer-motion'
import { Star, Users, Zap, Fuel, Gauge } from 'lucide-react'
import { Vehicle } from '@/lib/slices/vehiclesSlice'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/lib/slices/bookingsSlice'
import { Button } from '@/components/ui/button'

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const dispatch = useDispatch()

  const handleBooking = () => {
    dispatch(
      addToCart({
        id: vehicle.id,
        type: 'vehicle',
        itemId: vehicle.id,
        itemName: vehicle.name,
        quantity: 1,
        startDate: '',
        endDate: '',
        totalPrice: vehicle.pricePerDay,
        status: 'pending',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
      })
    )
  }

  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
      className="bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={vehicle.image || "/placeholder.svg"}
          alt={vehicle.name}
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
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
          {vehicle.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title and Type */}
        <h3 className="text-xl font-bold text-foreground mb-1">
          {vehicle.name}
        </h3>
        <p className="text-sm text-foreground/60 mb-4">{vehicle.type}</p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-foreground/70">
            <Users className="w-4 h-4 text-primary" />
            <span>{vehicle.seats} seats</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/70">
            <Zap className="w-4 h-4 text-primary" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/70">
            <Fuel className="w-4 h-4 text-primary" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/70">
            <Gauge className="w-4 h-4 text-primary" />
            <span>Well Maintained</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-foreground mb-2">Features:</p>
          <div className="flex flex-wrap gap-2">
            {vehicle.features.slice(0, 2).map((feature, index) => (
              <span key={index} className="text-xs bg-blue-100 text-primary px-2 py-1 rounded">
                {feature}
              </span>
            ))}
            {vehicle.features.length > 2 && (
              <span className="text-xs bg-gray-100 text-foreground/70 px-2 py-1 rounded">
                +{vehicle.features.length - 2} more
              </span>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(vehicle.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-foreground/70">
            {vehicle.rating} ({vehicle.reviews} reviews)
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">
              ₨{vehicle.pricePerDay.toLocaleString()}
            </p>
            <p className="text-xs text-foreground/60">per day</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBooking}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-semibold transition-all"
          >
            Rent Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
