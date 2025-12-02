
import Dcard from './Dcard'
import React, { useState } from 'react';
import Sdata from './Sdata'; // Assuming Sdata is an array of objects with id, image, title, desc, sidepara, paraImage_one, and paraImage_two properties
import './Destinations.css'
const Allitem = () => {
    const [items, setItems] = useState(Sdata);
  return (
    <>
        
       <section className='gallery desi mtop'>
            <div className="container">
                <div className="content grid">
                    {items.map((item) => {
                    return <Dcard key={item.id} item={item} />
                })}
                </div>
            </div>
       </section>
          
    
    </>
  )
}

export default Allitem