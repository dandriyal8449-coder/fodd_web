import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Navbar = ({ setShowLogin }) => {

    const { getTotalCartAmount } = useContext(StoreContext)

    const [menu, setMenu] = useState("home")
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className='navbar'>
            <Link to={'/'}><img src={assets.logo} alt="" className='logo' /></Link>

            <ul>
                <Link to={'/'} className={menu === "home" ? "active" : ""} onClick={() => setMenu("home")}>Home</Link>
                <a href='#explore-menu' className={menu === "menu" ? "active" : ""} onClick={() => setMenu("menu")}>Menu</a>
                <a href='#app-downlode' className={menu === "mobile-app" ? "active" : ""} onClick={() => setMenu("mobile-app")}>Mobile App</a>
                <a href='#footer' className={menu === "contact" ? "active" : ""} onClick={() => setMenu("contact")}>Contact Us</a>
            </ul>

            <div className='navbar-right'>
                <img src={assets.search_icon} className='search' alt="" />
                <div className='basket'>
                    <Link to={'/cart'}><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>

                <button onClick={() => setShowLogin(true)}>Sign in</button>

                <div className='menu-icon'>
                    {
                        menuOpen ? <IoClose onClick={() => setMenuOpen(!menuOpen)} /> : <GiHamburgerMenu onClick={() => setMenuOpen(!menuOpen)} />
                    }
                </div>
            </div>

            {/* small size screen navbar */}
            
            {
                menuOpen &&
                <div className='small-screen-menu'>
                <Link to={'/'} onClick={()=>setMenuOpen(!menuOpen)} className="nav-link">Home</Link>
                <a href='#explore-menu' onClick={()=>setMenuOpen(!menuOpen)} className="nav-link">Menu</a>
                <a href='#app-downlode' onClick={()=>setMenuOpen(!menuOpen)} className="nav-link">Mobile App</a>
                <a href='#footer' onClick={()=>setMenuOpen(!menuOpen)} className="nav-link">Contact Us</a>
            </div>
            }
        </div>
    )
}

export default Navbar