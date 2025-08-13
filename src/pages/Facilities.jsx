import { Facilities as FacilitiesSection } from "../components/Facilities";
import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
export const Facilities = () => {
  return (
   
<div className="min-h-screen">
    <Header/>
    <main className="container mx-auto pt-16">
    <FacilitiesSection/>
    </main>
    <Footer/>
    </div>
  )
}
    



  
