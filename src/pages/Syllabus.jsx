import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { SyllabusPage } from '../components/Syllabus'
export const Syllabus = () => {
  return (
     <div>
          <div className="min-h-screen">
              <Header/>
              <main className="container mx-auto pt-16">
                <SyllabusPage/>
              </main>
              <Footer/>
              </div>
        </div>
  )
}
