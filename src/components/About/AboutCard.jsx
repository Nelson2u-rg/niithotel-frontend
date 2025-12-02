 import React from 'react'
 import './About.css'
 
 function AboutCard() {
   return (
     <>

     <div className="aboutCard mptop flex_space">
        <div className="row row1">
            <h4>About Us</h4>
            <h1>We <span>Provide Solution</span> to maximize your comfort</h1>
            <p>Our long-term vision is to be the company of choice for guests, owners and talent. Whenever a guest plans a trip, or an investor or owner is thinking of a partner, or whenever someone is looking for a career in the hospitality industry, they will all think of Nelson Hotel Group first.</p>
            <p>At the heart of Nelson Hotel Group is our brand promise, Every Moment Matters. More than our signature, it is how we do business and who we are at the core. We create memorable moments and company success by inspiring our team members with our core beliefs.</p>
            <button className="secondary-btn">
            Explore More  <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
        <div className="row image">
             <img src="src/images/christiann-koepke-dQyS2pMYtok-unsplash.jpg" height={350} width={500} alt="" />
             <div className="control-btn">
                
             </div>
        </div>
     </div>
     
     
     </>
   )
 }
 
 export default AboutCard