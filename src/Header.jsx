import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='h-[70px] bg-pink-500 flex items-center justify-around text-white '>
        <h1 className='font-bold text-3xl text-white'>logo</h1>
        <nav>
            <ol className=' flex justify-around gap-20'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                 <li><Link to="/contact">Contact</Link></li>
                 <li><Link to="/fetch">Fetch</Link></li>
                
            </ol>
        </nav>
    </div>
  )
}

export default Header