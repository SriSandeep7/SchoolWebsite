import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

// Academic Events Data for 2024
const academicEvents = [
  { date: "01 Apr", event: "New Academic Year Begins" },
  { date: "15 Apr", event: "First Term Examinations" },
  { date: "01 May", event: "Summer Vacation Starts" },
  { date: "15 Jun", event: "Second Term Begins" },
  { date: "15 Sep", event: "Mid-term Examinations" },
  { date: "15 Dec", event: "Final Examinations" },
];

export const AcademicCalendar = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 shadow-lg">
            <CalendarDays className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
            Academic Calendar 2024
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Stay updated with key academic events and schedules for the year 2024.
          </p>
        </div>

        {/* Table View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto overflow-x-auto shadow-lg border border-gray-100 rounded-lg"
        >
          <table className="w-full border-collapse bg-white">
            <thead className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white">
              <tr>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Event</th>
              </tr>
            </thead>
            <tbody>
              {academicEvents.map((item, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-blue-50"
                >
                  <td className="p-3 font-medium text-gray-800">{item.date}</td>
                  <td className="p-3 text-gray-600">{item.event}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};
