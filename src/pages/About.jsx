import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { About as AboutSection } from '../components/About'
export const About = () => {
  return (
   <>
   <div className="min-h-screen">
     <Header />
     <main className="container mx-auto pt-16">
       <AboutSection />
     </main>
     <Footer />
   </div>
   </>
  )
}
