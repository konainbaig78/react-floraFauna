import React from 'react'
import Button from './button'
import { FaArrowRight } from "react-icons/fa"

const Pcard = ({className, bclass, cName}) => {
  return (
    <div className={` m-3 rounded-2xl  transition ease-out duration-300 hover:shadow-2xl hover:scale-105  ${className}`}>
      <div className={` flex flex-col items-start justify-evenly gap-9 relative  p-10 ${cName}`}>
        <h4 className='text-2xl'>Basic</h4>
        <h1 className='text-5xl flex gap-8 items-center'>$59 <p className={`text-gray-700 text-xl font-normal `}>per month</p> </h1>
        <p className={`text-xl text-gray-700 font-light `}>For small households or businesses with moderate energy consumption</p>
<Button className={` ${bclass}  transition ease-out duration-300 hover:shadow-2xl hover:scale-105 p-2 w-[300px] flex items-center gap-8 justify-center h-[60px] hover:bg-[#022C22] hover:text-white text-[#022C22] border-[1px] border-[#022C22]`} content='Get Started' icon={<FaArrowRight className='fill-[#022C22] font-light hover:fill-white' />}></Button>
      </div>
    </div>
  )
}

export default Pcard
