'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/lib/store'
import { setCategory, setDifficulty, setSortBy } from '@/lib/slices/filtersSlice'
import { addToCart } from '@/lib/slices/bookingsSlice'
import AdventureCard from '@/components/cards/AdventureCard'
import { Button } from '@/components/ui/button'
import { Star } from 'lucide-react'

const CATEGORIES = ['All', 'Adventure', 'Nature', 'Cultural', 'Safari']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

export default function AdventuresSection() {
  const dispatch = useDispatch()
  const adventures = useSelector((state: RootState) => state.adventures.items)
  const filters = useSelector((state: RootState) => state.filters.adventure)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)

  const sortedAdventures = adventures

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
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Most Popular Adventures</h2>
          <p className="text-lg text-foreground/70">
            Discover the most amazing and thrilling adventures waiting for you
          </p>
        </motion.div>

        {/* Adventures Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {sortedAdventures.length > 0 ? (
            sortedAdventures.map((adventure) => (
              <motion.div key={adventure.id} variants={itemVariants}>
                <AdventureCard adventure={adventure} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-xl text-foreground/60">
                No adventures found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
