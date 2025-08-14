import React from 'react'
import Pcard from '../components/pcard'

const Pricing = () => {
  return (
    <div id='price' className='bg-gradient-to-t from-[rgba(21,138,112,1)] to-[rgba(190,242,100,1)] text-white p-16 mt-6'>
      <div className=' flex flex-col items-center justify-center tect-center gap-4 m-3 p-16'>
        <h1 className='text-6xl text-black font-medium mb-7'>Pricing</h1>
        <p className='text-[18px] text-gray-700'>Our pricing plans are simple and designed to cater to households and companies of <br /> various sizes. Choose a plan that suits your needs and budget.</p>
      </div>
      <div className='flex items-center md:flex-col sm:flex-col md:gap-7 justify-evenly'>
        <Pcard className=' border-t-[#BEF260] text-black bg-[#BEF260]  ' cName='bg-[#FFF7ED] top-2  rounded-xl '></Pcard>
        <Pcard className=' bg-t-[#022C22] bg-[#022C22]' bclass='' cName='bg-[#BEF260] text-black top-9 rounded-b-2xl '></Pcard>
        <Pcard className=' border-t-[#BEF260] text-black bg-[#BEF260] ' cName='bg-[#FFF7ED] top-2 rounded-xl '></Pcard>
      </div>
    </div>
  )
}

export default Pricing
