'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/lib/store'
import { setCategory, setDifficulty, setSortBy } from '@/lib/slices/filtersSlice'
import { addToCart } from '@/lib/slices/bookingsSlice'
import AdventureCard from '@/components/cards/AdventureCard'
import { Button } from '@/components/ui/button'
import { Star, MessageCircle } from 'lucide-react'

const CATEGORIES = ['All', 'Adventure', 'Nature', 'Cultural', 'Safari']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

export default function AdventuresSection() {
  const dispatch = useDispatch()
  const gridRef = useRef<HTMLDivElement>(null)
  const adventures = useSelector((state: RootState) => state.adventures.items)
  const filters = useSelector((state: RootState) => state.filters.adventure)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)
  const [showAllAdventures, setShowAllAdventures] = useState(false)

  const sortedAdventures = adventures
  const displayedAdventures = showAllAdventures ? sortedAdventures : sortedAdventures.slice(0, 9)
  const hasMoreAdventures = sortedAdventures.length > 9

  // Scroll to grid when showing more adventures
  useEffect(() => {
    if (showAllAdventures && gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [showAllAdventures])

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
          ref={gridRef}
          key={showAllAdventures}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {displayedAdventures.length > 0 ? (
            displayedAdventures.map((adventure) => (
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

        {/* See More Button */}
        {hasMoreAdventures && !showAllAdventures && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Button
              onClick={() => setShowAllAdventures(true)}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-all"
              size="lg"
            >
              See More Adventures
            </Button>
          </motion.div>
        )}
      </div>

      {/* WhatsApp Chat Button */}
      <a
        href="https://wa.me/+923495086963"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 z-40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </section>
  )
}
