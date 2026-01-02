import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <div className="bg-green-900 text-white font-semibold ">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-amber-400 text-3xl font-bold ">Swechha.</h1>

        <ul className="hidden md:flex gap-8">
 <NavLink to="/">Home</NavLink>
 <NavLink to="/About">About</NavLink>
 <NavLink to="/portfolio">Portfolio</NavLink>
 <NavLink to="/contact">Contact</NavLink>
 </ul>
 <NavLink
          to="/contact"
          className="bg-white text-emerald-900 px-6 py-2 rounded-full"
        >
          Contact Me
        </NavLink>
 </div>
    </div>
  )
}

export default Header