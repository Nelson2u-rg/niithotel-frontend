import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Navbar } from './common/Navbar.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Hero from './components/HomeSection/Hero.jsx'
import Home from './components/Pages/Home.jsx'
import Slide from './components/HomeSection/Slide.jsx'
import About from './components/About/About.jsx'
import Gallery from './components/gallery/Gallery.jsx'
import Destinations from './components/Destinations/Home.jsx'
import Blog from './components/Blog/Blog.jsx'
import Testimonial from './components/Testimonial/Testimonial.jsx'
import Contact from './components/Contact/Contact.jsx'
import Login from './components/Login/Login.jsx'
import Register from './components/Login/Register.jsx'
import Reservation from './components/Reservation/Reservation.jsx'
import Housekeeping from './components/Housekeeping/Housekeeping.jsx'
import RoomService from './components/RoomService/RoomService.jsx'
import Spa from './components/Spa/Spa.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path='/' element={ <Home />}/>
        <Route path='/about' element={ <About />}/>
        <Route path='/gallery' element={ <Gallery />}/>
        <Route path='/destination' element={ <Destinations />}/>
        <Route path='/blog' element={ <Blog />}/>
        <Route path='/testimonial' element={ <Testimonial />}/>
        <Route path='/contact' element={ <Contact />}/>
        <Route path='/sign-in' element={ <Login />}/>
        <Route path='/register' element={ <Register />}/>
        <Route path='/reservation' element={ <Reservation />}/>
        <Route path='/housekeeping' element={ <Housekeeping />}/>
        <Route path='/room-service' element={ <RoomService />}/>
        <Route path='/spa' element={ <Spa />}/>
    </Routes>
    
    </BrowserRouter>
  </StrictMode>,
)
