import React from 'react'

const Card = (props) => {
  return (
    <>
        <div className="box">
            <i className="fa-solid fa-quote-left"></i>
            <div className="para">
                
                <p>{props.desc}</p>
            </div>
            <hr />
            <div className="details flex">
                <div className="img">
                    <img src={props.profile} alt="" />
                </div>
                <div className="name">
                    <h3>{props.name}</h3>
                    <label>{props.post}</label>
                </div>
            </div>
        </div>
    </>
  )  
}

export default Card 