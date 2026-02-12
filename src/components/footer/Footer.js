import React from 'react'
import './footer.css'
import { assets } from '../../assets/admin_assets/assets'
const Footer = () => {
  return (
    <div className='footer' id="footer">
      <div className='footer-content'>
        <div className='footer-content-left'>
            <img style={{height:"180px"}} src={assets.dabbalogo} alt=''/>
            <p>lorem30
            ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className='footer-social-icons'>
                <img src={assets.facebook_icon} alt=''/>
                <img src={assets.twitter_icon} alt=''/>
                <img src={assets.linkedin_icon} alt=''/>
            </div>
        </div>
        <div className='footer-content-center'>
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className='footer-content-right'>
            <h2>Get In Touch</h2>
            <ul>
                <li>1-34-564-999</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
       
      </div>
       <hr/>
        <p className='footer-copyroght'>Copyright 2025 &copy; DabbaNation.com - All Right Reserved</p>
    </div>
  )
}

export default Footer
