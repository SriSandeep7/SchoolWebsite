import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { AcademicCalendar as AcademicCalendarSection } from '../components/AcademicCalendar'
export const AcademicCalendar = () => {
  return (
    <>
    <div className="min-h-screen">
        <Header/>
        <main className="container mx-auto pt-16">
        <AcademicCalendarSection/>
        </main>
        <Footer/>
        </div>
        </>
  )
}
