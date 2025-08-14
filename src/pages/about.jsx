import { div } from 'motion/react-client'
import React from 'react'
import Card from '../components/card'
import Button from '../components/button'
import a1 from '../images/a1.png'
import a2 from '../images/a2.png'
import a3 from '../images/a3.png'


const About = () => {
  return (
   <div id="about" className='relative bg-white p-4 mt-7'>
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
    <div className='my-12 mx-13 flex-col gap-6 flex items-center justify-center bg-white' >
  <h1 className='-translate-y-4 md:text-4xl sm:text-4xl text-7xl text-center font-normal text-black p-10' style={{lineHeight:'66px', letterSpacing:'2px'}}>
    Our commitment to green energy is paving the way for a cleaner, healthier planet.
  </h1>
  <Button content='Get in touch' className={'bg-[#022C22] p-4 text-[20px] text-white hover:bg-[#BEF264] hover:text-[#022C22]'}></Button>
</div>
<div className='flex md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 md:gap-4 sm:gap-4 items-center justify-between'>
    <img src={a1} alt=""  />

  <img src={a2} alt="" />
  <img src={a3} alt="" />
  <img src={a1} alt=""  />

</div>
</div>

  )
}

export default About
