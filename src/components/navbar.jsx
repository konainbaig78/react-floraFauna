import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-[#022C22] flex items-center justify-center text-white list-none p-7 gap-2 transition-transform'>
      <NavLink to='/' className={({ isActive }) =>
    isActive ? "bg-[#09795f] text-white rounded-2xl p-4 " : "hover:text-[#BEF260]"}><li>Home</li></NavLink>
      <NavLink to='/about' className={({ isActive }) =>
    isActive ? "bg-[#09795f] text-white rounded-2xl p-4 " : "hover:text-[#BEF260]"}><li>About</li></NavLink>
      <NavLink to='/pricing' className={({ isActive }) =>
    isActive ? "bg-[#09795f] text-white rounded-2xl p-4 " : "hover:text-[#BEF260]"}><li>Pricing</li></NavLink>
      <NavLink to='/contact' className={({ isActive }) =>
    isActive ? "bg-[#09795f] text-white rounded-2xl p-4 " : "hover:text-[#BEF260]"}><li>Contact</li></NavLink>
      <NavLink to='/blog' className={({ isActive }) =>
    isActive ? "bg-[#09795f] text-white rounded-2xl p-4 " : "hover:text-[#BEF260]"}><li>Blog</li></NavLink>
    </div>
  )
}

export default Navbar
