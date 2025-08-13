import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { School, Library, Bus, Utensils, TreePine, Volleyball, Hospital } from "lucide-react";

export const Facilities = () => {
  const facilities = [
    {
      icon: School,
      title: "Smart Classrooms",
      description:
        "Digital boards and audio-visual learning tools to make lessons engaging and interactive.",
    },
    {
      icon: Library,
      title: "Library",
      description:
        "Well-stocked library with books in English, Telugu, and Hindi for all grades.",
    },
    
    {
      icon: Utensils,
      title: "Mid-Day Meals",
      description:
        "Nutritious free meals under the state government’s mid-day meal scheme.",
    },
    {
      icon: TreePine,
      title: "Green Campus",
      description:
        "Eco-friendly campus with plantation drives and a clean environment.",
    },
    {
      icon: Volleyball,
      title: "Sports Facilities",
      description:
        "Playground with equipment for cricket, volleyball, kabaddi, and athletics.",
    },
    {
      icon: Hospital,
      title: "Health Checkups",
      description:
        "Regular medical checkups and health awareness programs for all students.",
    },
  ];

  const [selected, setSelected] = useState(null);

  return (
    <section id="facilities" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-blue-800 mb-4"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Facilities
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            We provide modern facilities to ensure quality education and overall development
            of every student.
          </motion.p>
        </div>

        {/* Interactive Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={index}
                className="bg-white rounded-lg shadow-md border border-gray-100 p-6 cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, boxShadow: "0px 8px 24px rgba(0,0,0,0.15)" }}
                onClick={() => setSelected(facility)}
              >
                <motion.div
                  className="w-14 h-14 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-full flex items-center justify-center mb-4"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold text-indigo-800 mb-2">
                  {facility.title}
                </h3>
                <p className="text-gray-600">{facility.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal / Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
                  <selected.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-indigo-700">{selected.title}</h3>
              </div>
              <p className="text-gray-700">{selected.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
