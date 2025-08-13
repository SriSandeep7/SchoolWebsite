import { Programss as ProgramsSection } from "../components/Programs";
import React from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
export const Programss = () => {
  return (
    <>
        <div className="min-h-screen">
        <Header/>
        <main className="container mx-auto pt-16">
        <ProgramsSection/>
        </main>
        <Footer/>
        </div>
        </>
  )
}
