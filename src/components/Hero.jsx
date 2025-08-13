import React from "react";
import { motion } from "framer-motion";
import heroImage from "../assets/heroImage.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        whileHover={{ scale: 1.05 }}
      >
        <img
          src={heroImage}
          alt="MPUP School Penikeru"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tl from-blue-600 to-indigo-600 opacity-80 mix-blend-multiply"></div>
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-blue-900 px-4 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 text-amber-100 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          MPUP School
          <span className="block text-yellow-400 mt-2">Penikeru</span>
        </motion.h1>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.a
            href="/programs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-lg px-8 py-4 bg-yellow-400 text-indigo-900 rounded-full font-semibold shadow-md"
          >
            Explore Programs
          </motion.a>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-lg px-8 py-4 border border-blue-700 text-yellow-400 rounded-full font-semibold hover:bg-blue-700 hover:text-white shadow-md"
          >
            Contact Us
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-blue-900"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-6 h-10 border-2 border-blue-900 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-900 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};
