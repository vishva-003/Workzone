import React from 'react'
import './Coverpage.css'
import Homecover from '../assets/Homecover.webp'
import cover2 from '../assets/cover2.avif'
const Coverpage = () => {
  return (
    <div className='cover'>
        <div className="left">
            <h1>Hello Every one</h1>
            
            <p>Welcome to our Page</p>
        </div>
        <div className="right">
            <img src={cover2} alt="" />
        </div>
        
    </div>
  )
}

export default Coverpage