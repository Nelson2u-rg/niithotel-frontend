import React, { useState, useEffect } from 'react'
import "./Navbar.css"
import { Link, useNavigate } from 'react-router-dom';
import { apiCall, API_ENDPOINTS } from '../config/api'

export const Navbar = () => {
    const [click, setClick] = useState(false)
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        // Check if user is logged in
        const userData = localStorage.getItem('user')
        if (userData) {
            setUser(JSON.parse(userData))
        }
    }, [])

    const handleLogout = async () => {
        try {
            await apiCall(API_ENDPOINTS.AUTH.LOGOUT, { method: 'POST' })
        } catch (err) {
            // Logout error handled silently
        }
        localStorage.removeItem('user')
        setUser(null)
        navigate('/')
        window.location.reload()
    }

    const handleClick = () => setClick(!click)
    const closeMobileMenu = () => setClick(false)

  return ( 
    <>
    <nav className='navbar'>
         <div className='container flex_space'>
            <div className="menu-icon" onClick={handleClick }>
                <i className={click? "fa-solid fa-bars": "fa-solid fa-bars"} ></i>
            </div>
            <ul className={click? "nav-menu active": "nav-menu"}>
                
                <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
                <li><Link to="/about" onClick={closeMobileMenu} >About</Link></li>
                <li><Link to= "/gallery" onClick={closeMobileMenu} >Gallery</Link></li>
                <li><Link to="/destination" onClick={closeMobileMenu} >Destination</Link></li>
                <li><Link to="/blog" onClick={closeMobileMenu} >Blog</Link></li>
                <li><Link to="/testimonial" onClick={closeMobileMenu} >Testimonial</Link></li>
                <li><Link to="/contact" onClick={closeMobileMenu} >Contact Us</Link></li>
                {user && (
                    <li className="dropdown">
                        <Link to="#" onClick={(e) => { e.preventDefault(); }} className="dropdown-toggle">
                            Booking <i className="fa-solid fa-chevron-down"></i>
                        </Link>
                        <ul className="dropdown-menu">
                            <li><Link to="/reservation" onClick={closeMobileMenu}>Reservation</Link></li>
                            <li><Link to="/housekeeping" onClick={closeMobileMenu}>Housekeeping</Link></li>
                            <li><Link to="/room-service" onClick={closeMobileMenu}>Room Service</Link></li>
                            <li><Link to="/spa" onClick={closeMobileMenu}>Spa</Link></li>
                        </ul>
                    </li>
                )}
            </ul>

            <div className="login-area">
                {user ? (
                    <>
                        <li>
                            <span style={{color: 'white', fontWeight: 'bold', fontSize: '14px', marginRight: '10px'}}>{user.user_name}</span>
                        </li>
                        <li>
                            <button className='primary-btn' onClick={handleLogout}>Logout</button>
                        </li>
                    </>
                ) : (
                    <>
                        <li>
                            <Link to= "/sign-in">
                            <i className="fa-solid fa-arrow-right-to-bracket">Sign in</i>
                            </Link>
                        </li>
                        <li>
                            <Link to= "/register">
                            <i className="fa-solid fa-arrow-right-to-bracket">Register</i>
                            </Link>
                        </li> 
                        <li>
                            <Link to= "/contact">
                            <button className='primary-btn'>Request a Quote</button>
                            </Link>
                        </li>
                    </>
                )}
            </div>

         </div>
     </nav>


     <header>
        <div className="container flex_space">
            <div className="logo">
                <img src="src/Images/Melodyhotellogo.jpg" alt="Hotel Logo" height={100} width={170} />

            </div>

            <div className="contact flex_space">

                <div className="box flex_space">
                    <div className="icons">
                    <i className="fa-solid fa-phone-volume"></i>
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
                    <i className="fa-solid fa-clock"></i>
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
