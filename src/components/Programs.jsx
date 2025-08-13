import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Calculator, Beaker, Globe, Palette, Music } from "lucide-react";

export const Programss = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "English Literature",
      description:
        "Comprehensive language skills development with focus on communication and literature appreciation.",
      subjects: ["Grammar", "Composition", "Literature", "Speaking"],
      level: "All Classes",
    },
    {
      icon: Calculator,
      title: "Mathematics",
      description:
        "Strong foundation in mathematical concepts from basic arithmetic to advanced algebra.",
      subjects: ["Arithmetic", "Algebra", "Geometry", "Statistics"],
      level: "All Classes",
    },
    {
      icon: Beaker,
      title: "Science",
      description:
        "Hands-on learning experience in Physics, Chemistry, and Biology with practical applications.",
      subjects: ["Physics", "Chemistry", "Biology", "Lab Work"],
      level: "Classes 6-10",
    },
    {
      icon: Globe,
      title: "Social Studies",
      description:
        "Understanding history, geography, and civic responsibilities for well-rounded citizenship.",
      subjects: ["History", "Geography", "Civics", "Economics"],
      level: "All Classes",
    },
    {
      icon: Palette,
      title: "Arts & Crafts",
      description:
        "Creative expression through various art forms and craft activities to nurture imagination.",
      subjects: ["Drawing", "Painting", "Crafts", "Design"],
      level: "All Classes",
    },
    {
      icon: Music,
      title: "Cultural Activities",
      description:
        "Music, dance, and cultural programs to preserve traditions and develop artistic talents.",
      subjects: ["Music", "Dance", "Drama", "Events"],
      level: "All Classes",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6">
            Academic Programs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive curriculum designed to provide holistic education and
            prepare students for future challenges with strong foundational
            knowledge.
          </p>
        </motion.div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
                viewport={{ once: true }}
              >
                {/* Card Header */}
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800">
                    {program.title}
                  </h3>
                  <span className="inline-block mt-2 px-3 py-1 bg-yellow-400 text-blue-800 text-sm font-medium rounded-full">
                    {program.level}
                  </span>
                </div>

                {/* Card Body */}
                <div className="px-6 pb-6 text-center">
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {program.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 border border-indigo-800 text-blue-800 rounded-full text-xs"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
