// import React from 'react'

// import logo from '../images/logo-white.svg'
// import Button from '../components/button'
// import { FaArrowRight } from "react-icons/fa"


// const Navbar = () => {


//   return (
//     <div className='absolute    z-[999] bg-transparent  top-0 left-0 w-full flex items-center justify-evenly gap-[19rem] text-white list-none p-7 transition-transform'>
//     <div>
//     <img src={logo} className="w-[9rem] h-[4rem]"alt="" />
//     </div>
    
//       <div className='flex md:gap-0 sm:gap-0 items-center justify-center gap-3 font-medium'>
//        <li  onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })} className= 'text-white p-4 hover:[#BEF260] hover:cursor-pointer'>Home</li>
// <li onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >About </li>
//       <li onClick={() => document.getElementById("price").scrollIntoView({ behavior: "smooth" })} className= " text-white p-4 hover:text-[#BEF260] hover:cursor-pointer" >Pricing</li>
//       <li onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >Contact </li>
//       <li onClick={() => document.getElementById("testimonal").scrollIntoView({ behavior: "smooth" })} className=" text-white p-4  hover:text-[#BEF260] hover:cursor-pointer" >Testimonal </li>

//       </div>
//       <div>
//        <Button content='Get in touch' className='bg-transparent border-[1px] flex items-center gap-2 justify-center border-white p-2 hover:bg-white hover:text-[#022C22]' icon={<FaArrowRight className='fill-white font-light hover:fill-[#022C22]' />}></Button>
//       </div>
//     </div>
//   )
// }

// export default Navbar


import React, { useState } from 'react';
import logo from '../images/logo-white.svg';
import Button from '../components/button';
import { FaArrowRight } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className='absolute z-[999] bg-transparent top-0 left-0 w-full text-white p-7 transition-transform'>
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <img src={logo} className="w-[9rem] h-[4rem]" alt="Logo" />

        {/* Desktop Menu */}
        <ul className='hidden md:flex items-center gap-3 font-medium'>
          <li onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })} className='p-4 hover:text-[#BEF260] cursor-pointer'>Home</li>
          <li onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })} className="p-4 hover:text-[#BEF260] cursor-pointer">About</li>
          <li onClick={() => document.getElementById("price").scrollIntoView({ behavior: "smooth" })} className="p-4 hover:text-[#BEF260] cursor-pointer">Pricing</li>
          <li onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="p-4 hover:text-[#BEF260] cursor-pointer">Contact</li>
          <li onClick={() => document.getElementById("testimonal").scrollIntoView({ behavior: "smooth" })} className="p-4 hover:text-[#BEF260] cursor-pointer">Testimonal</li>
        </ul>

        {/* Desktop Button */}
        <div className='hidden md:block'>
          <Button 
            content='Get in touch' 
            className='bg-transparent border-[1px] flex items-center gap-2 justify-center border-white p-2 hover:bg-white hover:text-[#022C22]' 
            icon={<FaArrowRight className='fill-white font-light hover:fill-[#022C22]' />}
          />
        </div>

        {/* Hamburger Button */}
        <button 
          className='md:hidden flex flex-col gap-1 focus:outline-none'
          onClick={() => setOpen(!open)}
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='md:hidden mt-4 flex flex-col gap-4 items-center font-medium bg-[#022C22] p-6 rounded-lg'>
          <li onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })} className='hover:text-[#BEF260] cursor-pointer'>Home</li>
          <li onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })} className="hover:text-[#BEF260] cursor-pointer">About</li>
          <li onClick={() => document.getElementById("price").scrollIntoView({ behavior: "smooth" })} className="hover:text-[#BEF260] cursor-pointer">Pricing</li>
          <li onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="hover:text-[#BEF260] cursor-pointer">Contact</li>
          <li onClick={() => document.getElementById("testimonal").scrollIntoView({ behavior: "smooth" })} className="hover:text-[#BEF260] cursor-pointer">Testimonal</li>
          <Button 
            content='Get in touch' 
            className='bg-transparent border-[1px] flex items-center gap-2 justify-center border-white p-2 hover:bg-white hover:text-[#022C22]' 
            icon={<FaArrowRight className='fill-white font-light hover:fill-[#022C22]' />}
          />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
