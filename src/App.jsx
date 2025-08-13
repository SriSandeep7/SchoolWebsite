import React from "react"
import { Routes, Route } from "react-router-dom"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Faculty } from "./pages/Faculty"
import { Programss } from "./pages/Programss"
import { Facilities } from "./pages/Facilities"
import { AcademicCalendar } from "./pages/AcademicCalendar"
import { Timetable } from "./pages/Timetable"
import { Syllabus } from "./pages/Syllabus"
import { Contact } from "./pages/Contact"
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/programs" element={<Programss />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/academic-calendar" element={<AcademicCalendar />} />
      <Route path="/time-table" element={<Timetable />} />
      <Route path="/syllabus" element={<Syllabus />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App