'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/lib/store'
import { setCategory, setSortBy } from '@/lib/slices/filtersSlice'
import VehicleCard from '@/components/cards/VehicleCard'

const VEHICLE_TYPES = ['All', 'SUV', 'Sedan', 'Pickup Truck', 'Minivan', 'Bus', 'Compact SUV']

export default function VehiclesSection() {
  const dispatch = useDispatch()
  const vehicles = useSelector((state: RootState) => state.vehicles.items)
  const filters = useSelector((state: RootState) => state.filters.vehicle)
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const sortedVehicles = vehicles

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Explore Best Vehicles</h2>
          <p className="text-lg text-foreground/70">
            Choose from our fleet of well-maintained and comfortable vehicles
          </p>
        </motion.div>

        {/* Vehicles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {sortedVehicles.length > 0 ? (
            sortedVehicles.map((vehicle) => (
              <motion.div key={vehicle.id} variants={itemVariants}>
                <VehicleCard vehicle={vehicle} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-xl text-foreground/60">
                No vehicles found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
