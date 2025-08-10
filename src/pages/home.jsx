import React from 'react'
import './home.css'
import image from '../images/bg-waves.png'

const Home = () => {
  return (
    <div className="relative  bg-cover bg-center h-screen">
     <div  style={{backgroundImage:`url(${image})`}} className="absolute inset-0 bg-[#022C22] flex items-center justify-between">
       <h1 className='text-white'>home</h1>
     </div>
    </div>
  )
}

export default Home
