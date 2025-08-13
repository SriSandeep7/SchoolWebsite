import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
export const Home = () => {
  return (
   <>
         <div className="min-h-screen bg-white">
         {/* Header is fixed with height 4rem (16) so add padding-top in main */}
         <Header />
         <main className="pt-16">
           <Hero />
         </main>
         <Footer />
       </div>
   
       </>
  )
}
