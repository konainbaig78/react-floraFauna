import React from 'react'
import image from '../images/dots.png'

const Card = ({title,para}) => {
  return (
    <div className='flex flex-col items-start justify-center gap-5 text-black px-10 py-10'>
      <img className='w-8 h-8 ' src={image} alt="" />
      <h4 className='text-2xl font-medium'>{title}</h4>
      <p className='text-[16px]'>{para}</p>
      <p className='font-medium hover:text-teal-900'> Read more</p>
    </div>
  )
}

export default Card
