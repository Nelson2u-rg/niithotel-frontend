import React from 'react'

const Card = (props) => {
    const [popup, setPopup] = React.useState(false);
    const toggleModal = () => { 
        setPopup(!popup);
    }
  return (
    <>
        <div className="items">
            <div className="img">
                <img src={props.images} alt="" />
                <i className="fa-solid fa-magnifying-glass-plus" onClick={toggleModal}></i>
                {/* <i className="fa-solid fa-image" onClick={toggleModal}></i> */}
            </div>
            <div className="title">
                <h3> {props.title} </h3>
            </div>
            {popup && ( 
                <div className="popup">
                <div className="hide"></div>
                <div className="popup-content">
                    <br />
                    <button onClick={toggleModal}>Close</button>
                    <img src={props.images} alt={props.title || "Gallery image"} style={{maxWidth: '100%', height: 'auto', objectFit: 'contain'}} />
                </div>
            </div>
            )}

        </div>
    </>
  )
}

export default Card