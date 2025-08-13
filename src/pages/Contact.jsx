import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Contact as ContactSection } from '../components/Contact'
export const Contact = () => {
  return (
<div className="min-h-screen">
    <Header/>
    <main className="container mx-auto pt-16">
    <ContactSection/>
    </main>
    <Footer/>
    </div>  
    )
}
