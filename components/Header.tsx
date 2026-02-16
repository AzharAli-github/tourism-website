'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux'
import { RootState } from '@/lib/store'

export default function Header() {
  const cartCount = useSelector((state: RootState) => state.bookings.cart.length)

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-primary"
          >
            Adventure Tours
          </motion.div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <motion.a
            whileHover={{ color: '#3b82f6' }}
            href="#"
            className="text-foreground hover:text-primary transition-colors"
          >
            Home
          </motion.a>
          <motion.a
            whileHover={{ color: '#3b82f6' }}
            href="#"
            className="text-foreground hover:text-primary transition-colors"
          >
            Adventures
          </motion.a>
          <motion.a
            whileHover={{ color: '#3b82f6' }}
            href="#"
            className="text-foreground hover:text-primary transition-colors"
          >
            Vehicles
          </motion.a>
        </nav>

        {/* Cart Button */}
        <Link href="/bookings">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ShoppingCart className="w-6 h-6 text-foreground" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </Link>
      </div>
    </motion.header>
  )
}
