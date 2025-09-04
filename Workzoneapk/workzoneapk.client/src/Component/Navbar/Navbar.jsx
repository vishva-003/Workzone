import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import navicon from '../assets/navicon.webp'
import email from '../assets/email.png'
import { useLocation } from 'react-router-dom';

const Navbar = () => {
    let role = sessionStorage.getItem("role");

  return (
    <div className='Nav_container1'>
        <img src={navicon} alt="" />
        <div className="title">
        
         <h1>WorkZOne</h1> </div>  
         <div className="nav_link">
        
          <li><Link to='/Home'>Home</Link></li>
          <li><Link to='/Category'>Category</Link></li>
              {role==="Admin"&&<li ><Link to='/Booking'>Show Date</Link></li>}
       
         </div>
         <div className="nav_btn">
         <a href='/Signin'>Sign Out</a>
         </div>
          <div className="message">
              <a href="/Viewmsg"> <img src={email} alt="" id='message' /> </a>
      <div className="cart">
        <p>0</p>
      </div>
      </div>
    </div>
  )
}

export default Navbar