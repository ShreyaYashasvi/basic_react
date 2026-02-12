import React, {  useContext,useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'
import {StoreContext} from '../../context/StoreContext'
const Navbar = ({setshowLogin}) => {
  const [menu,setMenu]=useState("menu")
  const {getTotalCartAmount} = useContext(StoreContext);
  return (
    <div className='navbar'>
      <Link to="/"><img style={{width: '150px',
    height: '60px'}} src={assets.logo} alt="" /></Link>
      <ul className='nav-menu'>  
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href="#explore-menu" onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
        <a  href="#app-download"onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
        <a  href="#footer"onClick={()=>setMenu("Contact")} className={menu==="Contact"?"active":""}>Contact</a>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt="" />
        <div className='navbar-search-icon'>
           <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link> 
            <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <button onClick={()=>setshowLogin(true)}>sign in</button>
      </div>

    </div>
  )
}

export default Navbar
