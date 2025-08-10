import React from 'react'
import Home from './pages/home'
import About from './pages/about'
import Pricing from './pages/pricing'
import Contact from './pages/contact'
import Blog from './pages/blog'
import Navbar from './components/navbar'
import Layout from './components/layout'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'

const App = () => {
  const router= createBrowserRouter([
   {
    element:<Layout/>,
    children:[
       {
      path:'/',
      element:<Home/>
    },
    {
      path:'/about',
      element:<About/>
    },
    {
      path:'/pricing',
      element:<Pricing/>
    },
    {
      path:'/contact',
      element:<Contact/>
    },
    {
      path:'/blog',
      element:<Blog/>
    }
    ]
   }
  ])
  return (
    <div>
      
     <RouterProvider router={router}/>
    </div>
  )
}

export default App
