import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div>
        <nav className='flex justify-between p-5 items-center bg-amber-300'>
            <figure className='text-2xl font-semibold'>Browser-routing</figure>
            <ul className='flex gap-20 py-5'>
                <li className='text-2xl font-semibold' ><Link to="/">Home</Link></li>
                <li className='text-2xl font-semibold'><Link to="/about">About</Link></li>
                <li className='text-2xl font-semibold'><Link to="/careers">Careers</Link></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar