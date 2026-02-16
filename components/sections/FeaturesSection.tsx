'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, Users, Award, Headphones, MapPin } from 'lucide-react'

const FEATURES = [
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your safety and security are our top priority with verified operators',
  },
  {
    icon: Zap,
    title: 'Quick Booking',
    description: 'Book your adventure in just a few clicks with instant confirmation',
  },
  {
    icon: Users,
    title: 'Expert Guides',
    description: 'Experienced and knowledgeable guides for all your adventures',
  },
  {
    icon: Award,
    title: 'Best Prices',
    description: 'Guaranteed best prices with flexible payment options',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for any assistance you need',
  },
  {
    icon: MapPin,
    title: 'Multiple Locations',
    description: 'Access adventures and rentals across multiple destinations',
  },
]

export default function FeaturesSection() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Why Choose Us</h2>
          <p className="text-lg text-foreground/70">
            Experience the best adventure booking platform with unmatched features
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="mb-4 inline-flex p-3 bg-blue-100 rounded-full"
                >
                  <Icon className="w-8 h-8 text-primary" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/70">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
