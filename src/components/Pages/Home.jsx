
import React from 'react'
import Hero from '../HomeSection/Hero'
import AboutCard from '../About/AboutCard'
import './Home.css'

const Home = () => {
  return (
    <>
        <Hero/>
        <div className="home-container">
            <AboutCard/>
        </div>
    </>
  )
}

export default Home