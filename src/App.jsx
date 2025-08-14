import React from 'react'
import Home from './pages/home'
import About from './pages/about'
import Pricing from './pages/pricing'
import Contact from './pages/contact'
import Blog from './pages/blog'
import Navbar from './components/navbar'
import Stats from './components/stats'




const App = () => {
  
  return (
    <div className="min-h-screen text-white font-sans antialiased">
      <Navbar/>
      <Home/>
      <Stats/>
      <About/>
      <Pricing/>
      <Contact/>
      <Blog/>
    </div>
  )
}

export default App
