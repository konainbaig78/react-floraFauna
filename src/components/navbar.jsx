import React from 'react'

import logo from '../images/logo-white.svg'
import Button from '../components/button'
import { FaArrowRight } from "react-icons/fa"


const Navbar = () => {


  return (
    <div className='absolute z-[999] bg-transparent  top-0 left-0 w-full flex items-center justify-evenly gap-[19rem] text-white list-none p-7 transition-transform'>
    <div>
    <img src={logo} className="w-[9rem] h-[4rem]"alt="" />
    </div>
    
      <div className='flex items-center justify-center gap-3 font-medium'>
       <li  onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })} className= 'text-white p-4 hover:[#BEF260] hover:cursor-pointer'>Home</li>
<li onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >About </li>
      <li onClick={() => document.getElementById("pricing").scrollIntoView({ behavior: "smooth" })} className= " text-white p-4 hover:text-[#BEF260] hover:cursor-pointer" >Pricing</li>
      <li onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >Contact </li>
<li onClick={() => document.getElementById("blog").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >Blog</li>
      </div>
      <div>
       <Button content='Get in touch' className='bg-transparent border-[1px] flex items-center gap-2 justify-center border-white p-2 hover:bg-white hover:text-[#022C22]' icon={<FaArrowRight className='fill-white font-light hover:fill-[#022C22]' />}></Button>
      </div>
    </div>
  )
}

export default Navbar
