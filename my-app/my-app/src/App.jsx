import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Home from './Routes/Home'
import About from './Routes/About'
import Navbar from './Component/Navbar'
import Featured from './Routes/Featured'
import Hero from './Routes/Hero'
import Course from './Routes/Course'
import Contact from './Routes/Contact'
import Footer from './Component/Footer'
function App() {


     return (
    <>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  );

}

export default App
