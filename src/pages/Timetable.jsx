import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { TimetablesPage } from '../components/Timetable'
export const Timetable = () => {
  return (
    <div>
      <div className="min-h-screen">
          <Header/>
          <main className="container mx-auto pt-16">
            <TimetablesPage/>
          </main>
          <Footer/>
          </div>
    </div>
  )
}
