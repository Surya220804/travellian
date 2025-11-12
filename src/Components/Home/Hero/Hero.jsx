import React from "react";
import "./Hero.css";
import { FaArrowRight } from "react-icons/fa";
const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="home-container">
            <div className="main-message">
            <h1 className="heading h1">Start your unforgettable journey with us.</h1>
            <p className="para para-white">The best travel for your jouney begins now</p>
            </div>
            <div className="home-content">
                <div className="home-grid">
                    <div className="home-grid-item">
                        <label htmlFor="" className="label">Destination</label>
                        <select name="" id="" className="options">
                            <option value="" >Dubai</option>
                        </select>
                    </div>
                    <div className="home-grid-item">
                        <label htmlFor="" className="label">Person</label>
                        <select name="" id="" className="options">
                            <option value="" >2</option>
                        </select>
                    </div>
                    <div className="home-grid-item">
                        <label htmlFor="" className="label">Check In</label>
                        <select name="" id="" className="options">
                            <option value="" >Sun, 17th Sep 2020</option>
                        </select>
                    </div>
                    <div className="home-grid-item">
                        <label htmlFor="" className="label">Check Out</label>
                        <select name="" id="" className="options">
                            <option value="" >Tue, 17th Oct 2020</option>
                        </select>
                    </div>
                </div>
                <button className="btn hero-btn">Book Now <span><FaArrowRight size={20}/></span></button>
            
            </div>
        </div> 
      </div>
    </section>
  );
};

export default Hero;
