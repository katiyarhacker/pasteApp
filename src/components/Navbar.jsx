import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-4 bg-black text-white justify-center min-h-[50px] pt-[10px]'>
     <NavLink 
     to="/">
      Home
     </NavLink>

     <NavLink to="/pastes">Pastes</NavLink>
    </div>
  )
}

export default Navbar
