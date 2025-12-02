import React, { useState } from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom';



export const Navbar = () => {
    const [click, setClick] = useState(false)

    const handleClick = () => setClick(!click)
    const closeMobileMenu = () => setClick(!false)

  return ( 
    <>
    <nav className='navbar'>
         <div className='container flex_space'>
            <div className="menu-icon" onClick={handleClick }>
                <i class= {click? "fa-solid fa-bars": "fa-solid fa-bars"} ></i>
                {/* <i class="fa-solid fa-bars"></i> */}
            </div>
            <ul className= {click? "nav-menu active": "nav-menu"}>
                
                <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
                <li><Link to="/about" onClick={closeMobileMenu} >About</Link></li>
                <li><Link to= "/gallery" onClick={closeMobileMenu} >Gallery</Link></li>
                <li><Link to="/destination" onClick={closeMobileMenu} >Destination</Link></li>
                <li><Link to="/blog" onClick={closeMobileMenu} >Blog</Link></li>
                <li><Link to="/testimonial" onClick={closeMobileMenu} >Testimonial</Link></li>
                <li><Link to="/contact" onClick={closeMobileMenu} >Contact Us</Link></li>
                
            </ul>

            <div className="login-area">
                <li>
                    <Link to= "/sign-in">
                    <i class="fa-solid fa-arrow-right-to-bracket">Sign in</i>
                    </Link>
                </li>
                <li>
                    <Link to= "/register">
                    <i class="fa-solid fa-arrow-right-to-bracket">Register</i>
                    </Link>
                </li> 
                <li>
                    <Link to= "/contact">
                    <button className='primary-btn'>Request a Quote</button>
                    </Link>
                </li>
            </div>

         </div>
     </nav>


     <header>
        <div className="container flex_space">
            <div className="logo">
                {/* <img src="src/Images/Melodyhotellogo.jpg" alt="" height={10px} width={10px} /> */}
                <img src="src/Images/Melodyhotellogo.jpg" alt="Hotel Logo" height={100} width={170} />

            </div>

            <div className="contact flex_space">

                <div className="box flex_space">
                    <div className="icons">
                    <i class="fa-solid fa-phone-volume"></i>
                    </div>
                    <div className="text">
                        <h4>Call Us</h4>
                        <a href="tel:+2347066447728">+2347066447728</a>

                    </div>
                </div>

                <div className="box flex_space">
                    <div className="icons">
                        <i className="fa-solid fa-envelope"></i>
                    </div>
                    <div className="text">
                        <h4>Mail Us</h4>
                        <a href="mailto:Imagbe81@gmail.com">Imagbe81@gmail.com</a>
                    </div>
                    </div>


                <div className="box flex_space">
                    <div className="icons">
                    <i class="fa-solid fa-clock"></i>
                    </div>
                    <div className="text">
                        <h4>Working Hours</h4>
                        <Link to= '/contact'> Monday - Sunday: 9:00am to 6:00pm</Link>
                    </div>
                </div>
            </div>
        </div>
     </header>
    </>
  )
}
