import { div } from 'motion/react-client'
import React from 'react'
import Card from '../components/card'


const About = () => {
  return (
   <div className='relative bg-white p-4 mt-7'>
    <div className='bg-[#BEF264] pt-16 pb-24 px-5 text-black rounded-3xl'>
<div className='mx-7'>
  <ul className='border-b-[1px] border-b-[#05382c9f] mt-5 list-disc'>
    <li className='mx-6 my-5'>Solution</li>
  </ul>
</div>
<div>
  <h1 className='text-black text-6xl mt-20 mx-6 font-normal'>Key to clean future</h1>
  <div className=' grid grid-cols-2'>
    <Card  title='EV charging ' para='EVs use electricity as a power source, which can be generated from renewable energy sources. Our solutions help reducing greenhouse gas emissions in the transportation sector.'></Card>
    <Card  title='Solar Energy ' para='Solar panels convert sunlight into electricity. Photovoltaic (PV) cells on these panels capture the energy from the sun and convert it into electrical power.'></Card>
    <Card  title='Wind Energy ' para='Wind turbines harness the kinetic energy of the wind to generate electricity. Wind farms with multiple turbines are commonly used to produce large amounts of clean energy.'></Card>
    <Card  title='Hydropower ' para='This technology uses the energy from flowing water, such as rivers and dams, to turn turbines and generate electricity. It is one of the oldest forms of renewable energy'>
    </Card>
  </div>
</div>
    </div>
   </div>
  )
}

export default About
