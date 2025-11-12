import React from 'react'
import BlogImg from '../../../assets/Blog.png'
import './Blog.css'
const Blog = () => {
  return (
    <section className='blog'>
      <div className="container">
        <div className="blog-container">
        <div className="blog-heading">
          <h2 className='heading h2'>Our Blog</h2>
          <p className='para para-gray'>An insight the incredible experience in the world</p>
        </div>
        <div className="blog-grid">
            <img src={BlogImg} alt="" />
          <div className="blog-grid-items">
            <h3 className='heading h3'>Beautiful Italy Let’s travel</h3>
            <p className='para para-black'>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness. No one rejects, dislike, or avoids plasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremly painful. Nor again is there anyone who loves or pursues.</p>
            <a href="" className='para para-orange'>Read More</a>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Blog