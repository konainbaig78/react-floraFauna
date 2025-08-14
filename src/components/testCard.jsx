import React from 'react'
import img from '../images/user.png'

const TestCard = ({title,name,service}) => {
  return (
    <div className='flex md:flex-col sm:flex-col items-center justify-between gap-30 '>
      <img className='md:w-60 sm:w-60 sm:h-60 md:h-60' src={img} alt="" />
      <div>
        <h1 className='text-5xl md:text-3xl sm:text-3xl text-black mb-10 antialiased md:subpixel-antialiased'>{title}</h1>
        <p className='text-black text-lg antialiased md:subpixel-antialiased'>{name}</p>
        <p className='text-gray-700 text-lg antialiased md:subpixel-antialiased'>{service}</p>
      </div>
    </div>
  )
}

export default TestCard
