import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Faculty as FacultySection } from '../components/Faculty'
export const Faculty = () => {
  return (
    <>
    <div className="min-h-screen">
    <Header/>
    <main className="container mx-auto pt-16">
    <FacultySection/>
    </main>
    <Footer/>
    </div>
    </>
  )
}
