import React, { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/home/Home.js'
import Cart from './pages/cart/Cart.js'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder.js'
import Footer from './components/footer/Footer.js'
import Loginpopup from './components/LoginPopup/Loginpopup.js'
// import './App.css'

const App = () => {
  const[showLogin,setshowLogin]=useState(false)
  return (
    
    <>
      {showLogin?<Loginpopup setshowLogin={setshowLogin}/>:<></>}
    <div className='app'>
      <Navbar setshowLogin={setshowLogin} />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/order" element={<PlaceOrder/>}/>
      </Routes>

    </div>
    <Footer/>
    </>
  )
}

export default App
