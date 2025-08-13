import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Book, Users } from "lucide-react";
import principalImage from "../assets/principal.jpg";
import teacherMathImage from "../assets/mathteacher.jpeg";
import teacherScienceImage from "../assets/teacher-science.jpg";
import teacherEnglishImage from "../assets/englishteacher.jpeg";

export const Faculty = () => {
  const principal = {
    name: "Dr. Rajesh Kumar",
    position: "Principal",
    image: principalImage,
    qualifications: ["M.Ed", "Ph.D in Education", "B.Ed"],
    experience: "25+ Years",
    specialization: "Educational Leadership & Administration",
    achievements: [
      "Best Principal Award 2022",
      "Education Excellence Recognition",
      "Community Service Award",
    ],
  };

  const facultyMembers = [
    {
      name: "Mrs. Priya Sharma",
      subject: "Mathematics",
      image: teacherMathImage,
      qualifications: ["M.Sc Mathematics", "B.Ed"],
      experience: "12 Years",
      specialization: "Advanced Mathematics & Problem Solving",
      classes: ["Class 8", "Class 9", "Class 10"],
    },
    {
      name: "Mr. Suresh Reddy",
      subject: "Science",
      image: teacherScienceImage,
      qualifications: ["M.Sc Physics", "B.Ed"],
      experience: "15 Years",
      specialization: "Physics & Laboratory Experiments",
      classes: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
    },
    {
      name: "Mrs. Lakshmi Devi",
      subject: "English",
      image: teacherEnglishImage,
      qualifications: ["M.A English", "B.Ed"],
      experience: "10 Years",
      specialization: "Literature & Communication Skills",
      classes: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"],
    },
  ];

  const stats = [
    { icon: Users, label: "Total Faculty", value: "18" },
    { icon: GraduationCap, label: "Qualified Teachers", value: "100%" },
    { icon: Award, label: "Awards Won", value: "15+" },
    { icon: Book, label: "Avg Experience", value: "12 Years" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6">
            Our Dedicated Faculty
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet our experienced and passionate educators who are committed to
            nurturing young minds and shaping the future of our students at MPUP
            School Penikeru.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.05 }}
              >
                <Icon className="w-10 h-10 text-indigo-900 mx-auto mb-3" />
                <p className="text-3xl font-bold text-blue-800">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Principal */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-blue-800 text-center mb-8">
            Principal's Message
          </h3>
          <div className="bg-white rounded-xl shadow-lg max-w-4xl mx-auto p-8">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                    src={principal.image}
                    alt={principal.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-semibold text-blue-800">
                  {principal.name}
                </h4>
                <p className="text-gray-500">{principal.position}</p>
                <span className="inline-block mt-2 bg-yellow-400 text-blue-600 px-3 py-1 rounded-full text-sm">
                  {principal.experience}
                </span>
              </motion.div>
              <div className="md:col-span-2">
                <blockquote className="text-lg text-gray-600 italic mb-6 leading-relaxed">
                  "Education is the most powerful weapon which you can use to
                  change the world. At MPUP School Penikeru, we are committed to
                  providing quality education that empowers our students to
                  become responsible citizens and future leaders."
                </blockquote>
                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-blue-600">
                      Qualifications:
                    </h5>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {principal.qualifications.map((qual, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 px-2 py-1 rounded text-sm"
                        >
                          {qual}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-600">
                      Specialization:
                    </h5>
                    <p className="text-gray-600">{principal.specialization}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-600">
                      Recent Achievements:
                    </h5>
                    <ul className="text-gray-600 text-sm space-y-1 mt-1">
                      {principal.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-blue-400" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Faculty Grid */}
        <div>
          <h3 className="text-3xl font-bold text-blue-800 text-center mb-8">
            Teaching Faculty
          </h3>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2 } },
            }}
          >
            {facultyMembers.map((teacher, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="text-center p-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-xl font-semibold text-blue-800">
                    {teacher.name}
                  </h4>
                  <p className="text-blue-500 font-medium">
                    {teacher.subject} Teacher
                  </p>
                  <span className="inline-block mt-2 bg-yellow-400 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {teacher.experience}
                  </span>
                </div>
                <div className="px-6 pb-6 space-y-4">
                  <div>
                    <h5 className="font-semibold text-blue-600 text-sm mb-2">
                      Qualifications:
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {teacher.qualifications.map((qual, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 px-2 py-1 rounded text-xs"
                        >
                          {qual}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-600 text-sm mb-2">
                      Specialization:
                    </h5>
                    <p className="text-gray-600 text-sm">
                      {teacher.specialization}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-600 text-sm mb-2">
                      Teaching Classes:
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {teacher.classes.map((cls, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 px-2 py-1 rounded text-xs"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
