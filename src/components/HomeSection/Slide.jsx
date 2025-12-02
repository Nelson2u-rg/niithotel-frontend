import React, { useState, useEffect } from 'react';
import Data from './Data.js';
import '../HomeSection/Slide.css';

const Slide = ({ slides }) => {
  if (!Array.isArray(slides) || slides.length <= 0) return null;

  const [current, setCurrent] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [filteredCities, setFilteredCities] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const cityList = [
    'Orlando', 'Miami', 'Los Angeles', 'Tokyo',
    'New York', 'Houston', 'San Diego'
  ];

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

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);

    if (value.trim() === '') {
      setFilteredCities([]);
      setShowDropdown(false);
      return;
    }

    const matches = cityList.filter(city =>
      city.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredCities(matches);
    setShowDropdown(true);
  };

  const handleCitySelect = (city) => {
    setSearchInput(city);
    setFilteredCities([]);
    setShowDropdown(false);
  };

  return (
    <>
      <section className="slider">
        <div className="control-btn">
          <button className="prev" onClick={prevSlide}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button className="next" onClick={nextSlide}>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>

      {slides.map((slide, index) => (
        <div key={index} className={index === current ? 'slide active' : 'slide'}>
          {index === current && (
            <img className="sliderstyle" src={slide.images} alt={`Slide ${index}`} />
          )}
        </div>
      ))}

      <section className="slide-form">
        <div className="container">
          <h2>Enjoy Your Holiday</h2>
          <span>Search and Book Hotel</span>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="autocomplete">
              <input
                type="text"
                placeholder="Search city"
                value={searchInput}
                onChange={handleInputChange}
                onFocus={() => searchInput && setShowDropdown(true)}
              />
              {showDropdown && filteredCities.length > 0 && (
                <ul className="dropdown">
                  {filteredCities.map((city, index) => (
                    <li key={index} onClick={() => handleCitySelect(city)}>
                      {city}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex_space">
              <input type="date" placeholder="Check In" />
              <input type="date" placeholder="Check Out" />
            </div>
            <div className="flex_space">
              <input type="number" placeholder="Adult(s)(+18)" />
              <input type="number" placeholder="Children(0 - 17)" />
            </div>
            <input type="number" placeholder="Rooms" />
            <input type="submit" value="Search" className="submit" />
          </form>
        </div>
      </section>
    </>
  );
};

export default Slide;
