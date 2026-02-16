'use client'

import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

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
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-primary mb-4">Adventure Tours</h3>
            <p className="text-gray-300 mb-6">
              Your trusted partner for unforgettable adventures and travel experiences around the world.
            </p>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span>info@adventuretours.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Home
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Adventures
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Vehicles
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Contact Us
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Adventure Booking
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Vehicle Rental
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Group Tours
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Custom Itineraries
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Terms & Conditions
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  Cancellation Policy
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  FAQ
                </motion.a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 my-8"
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between"
        >
          {/* Copyright */}
          <p className="text-gray-400 text-center md:text-left mb-6 md:mb-0">
            © 2024 Adventure Tours. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="#"
              className="p-3 bg-primary/20 hover:bg-primary/40 rounded-full transition-all"
            >
              <Facebook className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="#"
              className="p-3 bg-primary/20 hover:bg-primary/40 rounded-full transition-all"
            >
              <Twitter className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="#"
              className="p-3 bg-primary/20 hover:bg-primary/40 rounded-full transition-all"
            >
              <Instagram className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="#"
              className="p-3 bg-primary/20 hover:bg-primary/40 rounded-full transition-all"
            >
              <Linkedin className="w-5 h-5 text-primary" />
            </motion.a>
          </div>

          {/* Scroll to Top */}
          <motion.button
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="p-3 bg-primary hover:bg-primary/90 rounded-full transition-all"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}
