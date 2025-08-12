import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../images/logo-white.svg'
import Button from '../components/button'
import { FaArrowRight } from "react-icons/fa"
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const location=useLocation()
  if(location.pathname !== '/'){
    return null
  }
  else{
    
  }
  return (
    <div className='absolute z-[999] bg-transparent  top-0 left-0 w-full flex items-center justify-evenly gap-[19rem] text-white list-none p-7 transition-transform'>
    <div>
    <img src={logo} className="w-[9rem] h-[4rem]"alt="" />
    </div>
    
      <div className='flex items-center justify-center gap-3 font-medium'>
        <NavLink to='/' className={({ isActive }) =>
    isActive ? " text-white p-4 " : "hover:text-[#BEF260]"}><li>Home</li></NavLink>
      <NavLink to='/about' className={({ isActive }) =>
    isActive ? "text-white p-4 " : "hover:text-[#BEF260]"}><li>About us</li></NavLink>
      <NavLink to='/pricing' className={({ isActive }) =>
    isActive ? " text-white p-4 " : "hover:text-[#BEF260]"}><li>Pricing</li></NavLink>
      <NavLink to='/contact' className={({ isActive }) =>
    isActive ? " text-white p-4 " : "hover:text-[#BEF260]"}><li>Contact us</li></NavLink>
      <NavLink to='/blog' className={({ isActive }) =>
    isActive ? " text-white p-4 " : "hover:text-[#BEF260]"}><li>Blog</li></NavLink>
      </div>
      <div>
       <Button content='Get in touch' className='bg-transparent border-[1px] flex items-center gap-2 justify-center border-white p-2 hover:bg-white hover:text-[#022C22]' icon={<FaArrowRight className='fill-white font-light hover:fill-[#022C22]' />}></Button>
      </div>
    </div>
  )
}

export default Navbar
