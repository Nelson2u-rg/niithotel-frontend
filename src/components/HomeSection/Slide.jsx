import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Data from './Data.js';
import '../HomeSection/Slide.css';

const Slide = ({ slides }) => {
  const navigate = useNavigate();
  
  if (!Array.isArray(slides) || slides.length <= 0) return null;

  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({
    check_in: '',
    check_out: '',
    guests: 1
  });

  const length = slides.length;

  const nextSlide = () => {
    setCurrent(prev => (prev === length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent(prev => (prev === 0 ? length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 2000);
    return () => clearInterval(interval);
  }, [current]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 1 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.check_in || !formData.check_out) {
      alert('Please select check-in and check-out dates');
      return;
    }
    
    // Navigate to reservation page with form data as URL parameters
    const params = new URLSearchParams({
      check_in: formData.check_in,
      check_out: formData.check_out,
      guests: formData.guests.toString()
    });
    
    navigate(`/reservation?${params.toString()}`);
  };

  return (
    <section className="slider">
      <div className="control-btn">
        <button className="prev" onClick={prevSlide}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <button className="next" onClick={nextSlide}>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      {slides.map((slide, index) => (
        <div key={index} className={index === current ? 'slide active' : 'slide'}>
          {index === current && (
            <img className="sliderstyle" src={slide.images} alt={`Slide ${index}`} />
          )}
        </div>
      ))}

      <div className="slide-form">
        <div className="container">
          <h2>Enjoy Your Holiday</h2>
          <span>Search and Book Hotel</span>
          <form onSubmit={handleSubmit}>
            <div className="flex_space">
              <input 
                type="date" 
                name="check_in"
                value={formData.check_in}
                onChange={handleChange}
                placeholder="Check In"
                min={new Date().toISOString().split('T')[0]}
                required
              />
              <input 
                type="date" 
                name="check_out"
                value={formData.check_out}
                onChange={handleChange}
                placeholder="Check Out"
                min={formData.check_in || new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="flex_space">
              <input 
                type="number" 
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                placeholder="Number of Guests"
                min="1"
                required
              />
            </div>
            <input type="submit" value="Search" className="submit" />
          </form>
        </div>
      </div>
    </section>
  );
};

export default Slide;
