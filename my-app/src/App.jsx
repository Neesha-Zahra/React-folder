// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { useState } from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import CourseCard from './Components/CourseCard'
import Footer from './Components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero />
      <div className="flex flex-wrap gap-6 justify-center py-16 px-10">
        <CourseCard
          title='HTML Basics'
          desc='Learn the foundation of web development'
          duration='1 Month'
          btn='Enroll Now'
        />
        <CourseCard
          title='CSS Styling'
          desc='Master layouts, flexbox and animations'
          duration='1 Month'
          btn='Enroll Now'
        />
        <CourseCard
          title='JavaScript'
          desc='Core JS concepts every developer needs'
          duration='2 Months'
          btn='Enroll Now'
        />
        <CourseCard
          title='ReactJS'
          desc='Build modern UIs with components and props'
          duration='3 Months'
          btn='Enroll Now'
        />
      </div>
      <Footer />
    </div>
  )
}

export default App

