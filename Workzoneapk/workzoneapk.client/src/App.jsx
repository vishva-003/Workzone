import React from 'react'
import Category from './Pages/Category/Category'
import Booking from './Pages/Booking/Booking'
import Navbar from './Component/Navbar/Navbar'
import Footer from './Component/Footer/Footer'
import Register from './Pages/Register/Register'
import Home from './Pages/Home/Home'
import Signin from './Pages/Login/Signin'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Building from './Pages/Building/Building'
import Landscape from './Pages/Landscape/Landscape'
import Web from './Pages/Web/Web'
import { useLocation } from 'react-router-dom';
import Message from './Pages/Message/Message'
import Viewmsg from './Pages/Viewmsg/Viewmsg'


const App = () => {
    const location = useLocation();
    const isLoginPage = location.pathname === '/' || location.pathname === '/Signin' || location.pathname==='/Register';

  return (
    <div>
      <>
      {!isLoginPage && <Navbar />}
              <Routes>
                  <Route path="/" element={<Signin/>} />
                  <Route path="/Home" element={<Home/>} />
                   <Route path="/Category" element={<Category/>}/>
                   <Route path="/Booking" element={<Booking/>}/>
        <Route path="/Register" element={<Register/>}/>
                  <Route path="/Signin" element={<Signin/>} />
                  <Route path="/Building" element={<Building/>} />
                  <Route path="/Landscape" element={<Landscape />} />
                  <Route path="/Message" element={<Message />} />
                  <Route path="/Viewmsg" element={<Viewmsg/>} />
        <Route path="/Web" element={<Web/>} />
        </Routes>
              {!isLoginPage && <Footer />}
      </>
    </div>
  )
}

export default App