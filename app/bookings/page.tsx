'use client'

import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/lib/store'
import { removeFromCart, clearCart } from '@/lib/slices/bookingsSlice'
import { Trash2, ShoppingCart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function BookingsPage() {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.bookings.cart)

  const totalPrice = cart.reduce((sum, item) => sum + item.totalPrice, 0)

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
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Your Bookings</h1>
            <p className="text-foreground/70">Review and manage your adventure bookings</p>
          </div>
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Back Home
            </Button>
          </Link>
        </motion.div>

        {cart.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <motion.div
                  key={item.itemId}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-lg shadow-lg p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{item.itemName}</h3>
                      <p className="text-sm text-foreground/60 capitalize">
                        {item.type} • Quantity: {item.quantity}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => dispatch(removeFromCart(item.itemId))}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </motion.button>
                  </div>

                  {/* Booking Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {item.startDate && (
                      <div>
                        <p className="text-xs text-foreground/60 mb-1">Start Date</p>
                        <p className="font-semibold text-foreground">{item.startDate}</p>
                      </div>
                    )}
                    {item.endDate && (
                      <div>
                        <p className="text-xs text-foreground/60 mb-1">End Date</p>
                        <p className="font-semibold text-foreground">{item.endDate}</p>
                      </div>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-foreground/70">Total:</span>
                    <span className="text-2xl font-bold text-primary">
                      ₨{item.totalPrice.toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Clear Cart Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => dispatch(clearCart())}
                className="w-full py-3 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition-colors"
              >
                Clear All Bookings
              </motion.button>
            </div>

            {/* Summary */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-b from-primary/10 to-primary/5 rounded-lg p-8 h-fit sticky top-8"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-foreground/70">Subtotal:</span>
                  <span className="font-semibold">₨{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Tax (5%):</span>
                  <span className="font-semibold">₨{(totalPrice * 0.05).toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-300 pt-4 flex justify-between">
                  <span className="font-bold text-foreground">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    ₨{(totalPrice * 1.05).toLocaleString()}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all"
              >
                Proceed to Payment
              </motion.button>

              <p className="text-xs text-foreground/60 text-center mt-4">
                Secure payment powered by trusted payment gateways
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <ShoppingCart className="w-16 h-16 text-foreground/30 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h2>
            <p className="text-foreground/70 mb-8">
              Start by booking amazing adventures and renting vehicles!
            </p>
            <Link href="/">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  )
}
