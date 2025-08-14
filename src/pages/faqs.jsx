import React from 'react'
import FaBox from '../components/faBox'

const FAQs = () => {
  return (
    <div className='bg-white m-9  '>
    <div className='text-center mb-16 flex flex-col gap-5 items-center justify-between'>
      <h1 className='text-6xl text-black '>FAQs</h1>
      <p className='text-lg text-gray-700'>Here you will find the answers to the frequently asked questions.</p>
    </div>
    <div className='flex flex-col items-center justify-between gap-5 text-black'>
<FaBox title='What is green energy?' description='Green energy is power generated from renewable, naturally replenishing sources like sunlight, wind, and water.'></FaBox>
<FaBox title='How does green energy benefits the environment?' description='Green energy reduces air and water pollution by replacing fossil fuels with clean, renewable sources.
It also helps fight climate change by cutting greenhouse gas emissions.'></FaBox>
<FaBox title='What green energy solutions does your company offer?' description='We offer solar panel installations, wind energy systems, and energy storage solutions.
Our services also include energy efficiency consulting to reduce overall power consumption.'></FaBox>
<FaBox title='How do solar panels work?' description='Solar panels convert sunlight into electricity using photovoltaic (PV) cells.
These cells generate direct current (DC), which is then converted to alternating current (AC) for home or business use.'></FaBox>

    </div>
    </div>
  )
}

export default FAQs
