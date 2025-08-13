import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export const SyllabusPage = () => {
  const syllabusFiles = [
    { class: "Class 1", file: "/syllabus/class1.pdf" },
    { class: "Class 2", file: "/syllabus/class2.pdf" },
    { class: "Class 3", file: "/syllabus/class3.pdf" },
    { class: "Class 4", file: "/syllabus/class4.pdf" },
    { class: "Class 5", file: "/syllabus/class5.pdf" },
    { class: "Class 6", file: "/syllabus/class6.pdf" },
    { class: "Class 7", file: "/syllabus/class7.pdf" },
    { class: "Class 8", file: "/syllabus/class8.pdf" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 shadow-lg">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
            Syllabus
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Download the syllabus for classes 1 to 8 for the academic year 2024-25.
          </p>
        </div>

        {/* Syllabus Table */}
        <div className="overflow-x-auto">
          <motion.table
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200"
          >
            <thead className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Class</th>
                <th className="px-6 py-3 text-left">Download</th>
              </tr>
            </thead>
            <tbody>
              {syllabusFiles.map((item, index) => (
                <motion.tr
                  key={item.class}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b hover:bg-blue-50 transition-colors"
                >
                  <td className="px-6 py-3 font-medium text-gray-800">
                    {item.class}
                  </td>
                  <td className="px-6 py-3">
                    <a
                      href={item.file}
                      download
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-md bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white hover:opacity-90"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Download</span>
                    </a>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </div>
      </div>
    </section>
  );
};
