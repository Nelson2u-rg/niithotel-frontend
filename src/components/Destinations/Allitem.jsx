
import Dcard from './Dcard'
import React, { useState } from 'react';
import Sdata from './Sdata';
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