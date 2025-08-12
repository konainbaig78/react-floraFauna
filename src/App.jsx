import React from 'react'
import Home from './pages/home'
import About from './pages/about'
import Pricing from './pages/pricing'
import Contact from './pages/contact'
import Blog from './pages/blog'
import Navbar from './components/navbar'
import Layout from './components/layout'
// import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  // const router= createBrowserRouter([
  //  {
  //   element:<Layout/>,
  //   children:[
  //      {
  //     path:'/',
  //     element:<Home/>
  //   },
  //   {
  //     path:'/about',
  //     element:<About/>
  //   },
  //   {
  //     path:'/pricing',
  //     element:<Pricing/>
  //   },
  //   {
  //     path:'/contact',
  //     element:<Contact/>
  //   },
  //   {
  //     path:'/blog',
  //     element:<Blog/>
  //   }
  //   ]
  //  }
  // ])
  return (
    <div>
       <Router>
      <Routes>
        {/* Layout wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
        </Route>
      </Routes>
    </Router>
     <div className="min-h-screen bg-slate-950 text-white font-sans antialiased">
     
      <About/>
     </div>
      
     {/* <RouterProvider router={router}/> */}
    </div>
  )
}

export default App
