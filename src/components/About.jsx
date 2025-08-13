import React from "react";
import { Users, Award, BookOpen, Heart } from "lucide-react";
import { motion } from "framer-motion";
import studentsImage from "../assets/students-learning.jpg";

export const About = () => {
  const stats = [
    { icon: <Users className="w-12 h-12 text-blue-800 mx-auto mb-3" />, label: "Students", value: "50+" },
    { icon: <BookOpen className="w-12 h-12 text-blue-800 mx-auto mb-3" />, label: "Programs", value: "15+" },
    { icon: <Award className="w-12 h-12 text-blue-800 mx-auto mb-3" />, label: "Awards", value: "25+" },
    { icon: <Heart className="w-12 h-12 text-blue-800 mx-auto mb-3" />, label: "Years", value: "10+" },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-blue-800 mb-6"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              About Our School
            </motion.h2>

            <motion.p
              className="text-lg text-gray-600 mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              MPUP School Penikeru has been a beacon of educational excellence in Mandapeta, 
              nurturing generations of students with strong values, quality education, and 
              holistic development. Our commitment to rural education has made us a trusted 
              name in the community.
            </motion.p>

            {/* Bullet Points */}
            <div className="space-y-4 mb-8">
              {[
                { color: "bg-indigo-600", text: "Quality Education: Experienced faculty delivering excellence in academics" },
                { color: "bg-green-500", text: "Value-Based Learning: Building character alongside academic knowledge" },
                { color: "bg-yellow-500", text: "Community Focus: Serving rural students with modern educational facilities" }
              ].map((point, i) => (
                <motion.div
                  key={i}
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.4 }}
                >
                  <div className={`w-2 h-2 ${point.color} rounded-full mt-3`}></div>
                  <p className="text-gray-700">{point.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap -m-4 text-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="p-4 md:w-1/4 sm:w-1/2 w-full"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.15, duration: 0.4 }}
                >
                  <div className="border-2 border-gray-200 px-4 py-6 rounded-lg hover:shadow-lg transition-all">
                    {stat.icon}
                    <h2 className="title-font font-medium text-3xl text-gray-900">
                      {stat.value}
                    </h2>
                    <p className="leading-relaxed">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <motion.img
                src={studentsImage}
                alt="Students learning at MPUP School"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-green-400 rounded-full opacity-20"
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
              transition={{ repeat: Infinity, duration: 3 }}
            ></motion.div>
            <motion.div
              className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400 rounded-full opacity-30"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
