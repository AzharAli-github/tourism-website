'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    question: 'How do I book an adventure?',
    answer:
      'Simply search for your desired adventure, select your preferred dates, and click the "Book Now" button. You can complete the booking by providing your details and confirming the payment.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'You can cancel your booking up to 7 days before the adventure date for a full refund. Cancellations within 7 days will incur a 50% cancellation fee.',
  },
  {
    question: 'Do you offer group discounts?',
    answer:
      'Yes, we offer special group discounts for bookings of 10 or more people. Please contact our customer support team for more details.',
  },
  {
    question: 'Are the guides professional and experienced?',
    answer:
      'All our guides are certified, experienced, and have undergone extensive training. They are committed to ensuring your safety and providing the best experience.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept credit cards, debit cards, bank transfers, and online payment platforms. All transactions are secure and encrypted.',
  },
  {
    question: 'Can I modify my booking dates?',
    answer:
      'Yes, you can modify your booking dates up to 14 days before the adventure. You may incur a change fee depending on availability.',
  },
]

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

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
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-foreground/70">
            Find answers to the most common questions about our services
          </p>
        </motion.div>

        {/* FAQs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <motion.button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                whileHover={{ backgroundColor: '#f9fafb' }}
              >
                <h3 className="text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-primary flex-shrink-0 ml-4" />
                </motion.div>
              </motion.button>

              {/* Answer */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200"
                  >
                    <p className="px-6 py-4 text-foreground/70">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
