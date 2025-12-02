import React from 'react'


const BlogCard = ({item :{id, date, catgeory, title, cover, para, desc}}) => {
  return (
    <>
        <div className="items">
            <div className="img"> 
                <img src={cover} alt="" />
            </div>
            <div className="category flex_space">
                <span>{date}</span>
                <label>{catgeory}</label>
            </div>
            <div className="details">
                <h3>{title}</h3>
                <p>{para}</p>
            </div>
        </div>
    </>
  )
}

export default BlogCard