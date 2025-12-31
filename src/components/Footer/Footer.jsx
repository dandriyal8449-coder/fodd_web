import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className='footer-contant'>
            <div className='footer-left'>
                <img src={assets.logo} className='footer-logo' alt="" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium voluptatem necessitatibus esse vitae adipisci mollitia unde temporibus, rem porro vel!</p>
                <div className='footer-socail-icon'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                </div>
            </div>
            <div className="footer-middle">
                <h3 className='footer-title'>COMPANY</h3>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-right">
                <h3 className='footer-title'>GET IN TOUCH</h3>
                <ul>
                    <li>+1-212-456-7890</li>
                    <li>contact@tomato.com</li>
                </ul>
            </div>
        </div>
        <hr />
        <p className='footer-copyright'>Copyright 2025 © Tomato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer