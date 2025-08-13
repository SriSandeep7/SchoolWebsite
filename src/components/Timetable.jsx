import { motion } from "framer-motion";
import { Download, Clock } from "lucide-react";
const timetables = [
  { class: "Class 1", file: "../timetables/class1.pdf" },
  { class: "Class 2", file: "/timetables/class2.pdf" },
  { class: "Class 3", file: "/timetables/class3.pdf" },
  { class: "Class 4", file: "/timetables/class4.pdf" },
  { class: "Class 5", file: "/timetables/class5.pdf" },
  { class: "Class 6", file: "/timetables/class6.pdf" },
  { class: "Class 7", file: "/timetables/class7.pdf" },
  { class: "Class 8", file: "/timetables/class8.pdf" },
];

export const TimetablesPage = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 shadow-lg">
            <Clock className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
            Class Timetables (1st – 8th)
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Download the timetable for your class and stay on top of your schedule.
          </p>
        </div>

        {/* Timetable Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {timetables.map((item, index) => (
            <motion.div
              key={item.class}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-blue-800">{item.class}</h3>
              <p className="text-gray-600 mt-2">Download your latest timetable in PDF format.</p>
              <a
                href={item.file}
                download
                className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white rounded-lg shadow hover:opacity-90 transition"
              >
                <Download className="w-5 h-5 mr-2" />
                Download
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
