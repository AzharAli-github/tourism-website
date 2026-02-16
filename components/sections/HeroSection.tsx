'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Calendar } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSearchQuery, setLocation } from '@/lib/slices/filtersSlice'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  const dispatch = useDispatch()
  const [searchInput, setSearchInput] = useState('')
  const [locationInput, setLocationInput] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const handleSearch = () => {
    dispatch(setSearchQuery({ type: 'adventure', query: searchInput }))
    dispatch(setLocation({ type: 'adventure', location: locationInput }))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-[700px] bg-gradient-to-b from-primary/10 to-transparent py-16 px-4">
      {/* Background Image */}
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)',
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold text-foreground text-center mb-6 text-balance"
        >
          Explore the Beauty of Adventure
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-foreground/70 text-center mb-12 text-balance"
        >
          Discover amazing destinations and unforgettable experiences around the world
        </motion.p>

        {/* Search Box */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-lg shadow-2xl p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Search Input */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-3">
              <Search className="w-5 h-5 text-primary" />
              <input
                type="text"
                placeholder="Search adventures, destinations..."
                className="bg-transparent outline-none flex-1 text-foreground"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            {/* Location Input */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-3">
              <MapPin className="w-5 h-5 text-primary" />
              <input
                type="text"
                placeholder="Location"
                className="bg-transparent outline-none flex-1 text-foreground"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
              />
            </div>

            {/* Start Date */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-3">
              <Calendar className="w-5 h-5 text-primary" />
              <input
                type="date"
                className="bg-transparent outline-none flex-1 text-foreground"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            {/* End Date */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-3">
              <Calendar className="w-5 h-5 text-primary" />
              <input
                type="date"
                className="bg-transparent outline-none flex-1 text-foreground"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          {/* Search Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={handleSearch}
              className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold text-lg"
            >
              Search Adventures
            </Button>
          </motion.div>
        </motion.div>

        {/* Quick Filter Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-primary text-white rounded-full font-semibold"
          >
            Popular
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-white text-primary border-2 border-primary rounded-full font-semibold"
          >
            Budget Friendly
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-white text-primary border-2 border-primary rounded-full font-semibold"
          >
            Adventure Seekers
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-white text-primary border-2 border-primary rounded-full font-semibold"
          >
            Family Tours
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}
