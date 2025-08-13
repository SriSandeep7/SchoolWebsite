import { useState } from "react";
import {
  Menu,
  X,
  Building,
  Users,
  Trophy,
  Book,
  Phone,
  School,
  House,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAcademicsOpen, setIsAcademicsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/", icon: House },
    { name: "About", path: "/about", icon: Building },
    { name: "Faculty", path: "/faculty", icon: Users },
    { name: "Programs", path: "/programs", icon: Trophy },
    { name: "Facilities", path: "/facilities", icon: Building },
    {
      name: "Academics",
      icon: Book,
      dropdown: [
        { name: "Academic Calendar", path: "/academic-calendar" },
        { name: "Time Table", path: "/time-table" },
        { name: "Syllabus", path: "/syllabus" },
      ],
    },
    { name: "Contact", path: "/contact", icon: Phone },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-white/95 via-blue-50/95 to-white/95 backdrop-blur-lg shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900">
              <School className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                MPUP School
              </h1>
              <p className="text-xs text-blue-900">Penikeru</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map(({ name, path, icon: Icon, dropdown }) =>
              dropdown ? (
                <div
                  key={name}
                  className="relative"
                  onMouseEnter={() => setIsAcademicsOpen(true)}
                  onMouseLeave={() => setIsAcademicsOpen(false)}
                >
                  <button
                    className="flex items-center space-x-1 font-medium hover:text-blue-700"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsAcademicsOpen((prev) => !prev);
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isAcademicsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Animated Dropdown */}
                  <AnimatePresence>
                    {isAcademicsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg border z-50"
                        onMouseEnter={() => setIsAcademicsOpen(true)}
                        onMouseLeave={() => setIsAcademicsOpen(false)}
                      >
                        {dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.path}
                            className="block px-4 py-2 hover:bg-blue-50"
                          >
                            {item.name}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={name}
                  href={path}
                  className="flex items-center space-x-1 font-medium hover:text-blue-700"
                >
                  <Icon className="w-4 h-4" />
                  <span>{name}</span>
                </a>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200/50">
            <nav className="flex flex-col space-y-4">
              {navItems.map(({ name, path, icon: Icon, dropdown }) =>
                dropdown ? (
                  <div key={name}>
                    <button
                      onClick={() => setIsAcademicsOpen(!isAcademicsOpen)}
                      className="flex items-center justify-between w-full py-2"
                    >
                      <span className="flex items-center space-x-2">
                        <Icon className="w-5 h-5" />
                        <span>{name}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          isAcademicsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isAcademicsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.2 }}
                          className="pl-8 space-y-2"
                        >
                          {dropdown.map((item) => (
                            <a
                              key={item.name}
                              href={item.path}
                              onClick={() => setIsMenuOpen(false)}
                              className="block text-sm text-gray-700 hover:text-blue-700"
                            >
                              {item.name}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={name}
                    href={path}
                    className="flex items-center space-x-2 py-2 hover:text-blue-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{name}</span>
                  </a>
                )
              )}
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                <button className="mt-4 w-full bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white hover:opacity-90 px-4 py-2 rounded-lg">
                  Admissions Open
                </button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
