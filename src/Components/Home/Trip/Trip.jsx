import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faStar } from "@fortawesome/free-solid-svg-icons";
import Trip1TabImg from '../../../assets/Trip1.png'
import Trip2TabImg from '../../../assets/Trip2.png'
import Trip3TabImg from '../../../assets/Trip3.png'
import Trip1LapImg from '../../../assets/Trip1Lap.png'
import Trip2LapImg from '../../../assets/Trip2Lap.png'
import Trip3LapImg from '../../../assets/Trip3Lap.png'
import Trip1MobileImg from '../../../assets/Trip1Mobile.png'
import Trip2MobileImg from '../../../assets/Trip2Mobile.png'
import Trip3MobileImg from '../../../assets/Trip3Mobile.png'


import './Trip.css'
const Trip = () => {
  return (
    <section className='trip'>
      <div className="container">
        <div className="trip-container">
          <div className="trip-heading">
            <h3 className='heading h3 whitespace trip-h3'>Trip Planners</h3>
            <p className='para para-gray'>20 years from now you will be more disappointed by the things that you didn’t do. Stop regretting and start travelling, start throwing off the bowlines.</p>
               <div class="btn-wrapper">
                <span class="left"></span>
                <button class="btn trip-btn">View all trip plans</button>
                <span class="right"></span>
              </div>
          </div>
         

          <div className="trip-grid">
            <div className="trip-grid-item">
                <picture>
                <source srcSet={Trip1MobileImg} media="(max-width: 479px)" />
                <source srcSet={Trip1TabImg} media="(max-width: 767px)" />
                <img src={Trip1LapImg} alt="Guided Tour" />
              </picture>
              <div className="place-price">
                <h2 className='place-name'>Guided Tour</h2>
                <span className='place-name'>€99/Day</span>
              </div>
              <div className="location">
                <h4 className='location-name'>Rome City Tour</h4> 
              </div>
              <div className="rating">
                <div className="star whitespace">
                {[...Array(5)].map((i) => (
                    <FontAwesomeIcon key={i} icon={faStar}/>
                  ))}
                  </div>
                  <div class="place-name whitespace">7 Days Tour</div>

              </div>
            </div>
              <div className="trip-grid-item">
             <picture>
                <source srcSet={Trip2MobileImg} media="(max-width: 479px)" />
                <source srcSet={Trip2TabImg} media="(max-width: 767px)" />
                <img src={Trip2MobileImg} alt="" />
              </picture>

              <div className="place-price">
                <h2 className='place-name'>Guided Tour</h2>
                <span className='place-name'>€99/Day</span>
              </div>
              <div className="location">
                <h4 className='location-name whitespace'>Rome City Tour</h4>
              </div>
              <div className="rating">
                <div className="star whitespace">
                {[...Array(5)].map((i) => (
                    <FontAwesomeIcon key={i} icon={faStar}/>
                  ))}
                  </div>
                  <div class="place-name whitespace">7 Days Tour</div>
              </div>
            </div>
            <div className="trip-grid-item">
                <picture>
                <source srcSet={Trip3MobileImg} media="(max-width: 480px)" />
                <source srcSet={Trip3TabImg} media="(max-width: 768px)" />
                <img src={Trip3LapImg} alt="" />
              </picture>
              <div className="place-price">
                <h2 className='place-name'>Guided Tour</h2>
                <span className='place-name'>€99/Day</span>
              </div>
              <div className="location">
                <h4 className='location-name'>Rome City Tour</h4> 
              </div>
              <div className="rating">
                <div className="star whitespace">
                {[...Array(5)].map((i) => (
                    <FontAwesomeIcon key={i} icon={faStar}/>  
                  ))}
                  </div>
                  <div class="place-name whitespace">7 Days Tour</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Trip;