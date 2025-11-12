import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import Destination1 from '../../../assets/Destination1.png';
import Destination2 from '../../../assets/Destination2.png';
import Destination3 from '../../../assets/Destination3.png';
import DestinationTab from '../../../assets/DestinationTab.png';
import DestinationMobile from '../../../assets/DestinationMobile.png';
import './Destinations.css';
import { useState, useEffect } from 'react';

const Destinations = () => {
  const places = [
    { id: 1, name: 'Monument of Berlin', location: 'Berlin, Germany', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination1 } },
    { id: 2, name: 'Millennium Bridge', location: 'London, United Kingdom', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination2 } },
    { id: 3, name: 'Rialto Bridge', location: 'Venice, Italy', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination3 } },
    { id: 4, name: 'Barcelona', location: 'Spain', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination1 } },
    { id: 5, name: 'Eiffel Tower', location: 'Paris, France', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination2 } },
    { id: 6, name: 'Colosseum', location: 'Rome, Italy', images: { mobile: DestinationMobile, tablet: DestinationTab, desktop: Destination3 } },
  ];

  const [startIndex, setStartIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)

  useEffect(() => {
    const updateVisibleCount = () => {
      window.innerWidth<768 ? setVisibleCount(1) : setVisibleCount(3)
    }
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount)
    return () => window.removeEventListener('resize', updateVisibleCount)  
  }, [])

  const handleNext = () => {
    if (startIndex + visibleCount < places.length) {
      setStartIndex(startIndex + 1)
    }
  }
  const handlePrev = () => {
  
    startIndex>0 ? setStartIndex(startIndex-1):''
  }

  const visiblePlaces = places.slice(startIndex, startIndex + visibleCount)

  const ResponsivePicture = ({ images }) => (
    <picture>
     <source srcSet={images.mobile} media="(max-width: 480px)" />
      <source srcSet={images.tablet} media="(max-width: 800px)" />
      <img src={images.desktop} alt="" />
    </picture>
  );

  return (
    <section className="destination">
      <div className="container">
        <div className="destination-header">
          <div className="destination-title">
            <h2 className="heading h2">Popular Destinations</h2>
            <p className="para para-gray">
              Most popular destinations around the world, from historical places to natural wonders.
            </p>
          </div>
        <div className="destination-btn">
          <button className="arrow-btn prev" onClick={handlePrev} disabled={startIndex === 0}>
            <ChevronLeft/>
          </button>
          <button className="arrow-btn next" onClick={handleNext} disabled={startIndex + visibleCount >= places.length}>
            <ChevronRight/>
          </button>
        </div>
        </div>
        <div className="destinations">
          {visiblePlaces.map((place) => (
            <div className="destination-item" key={place.id}>
              <div className="image-wrapper">
                <ResponsivePicture images={place.images} alt='' />
                <div className="destination-info">
                  <div className="heading h5">{place.name}</div>
                  <div className="destination-location">
                    <MapPin />
                    <span className="para para-white">{place.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
           <div className="destination-btn-mobile">
        <button className="arrow-btn prev" onClick={handlePrev} disabled={startIndex === 0}>
          <ChevronLeft/>
        </button>
        <button className="arrow-btn next" onClick={handleNext} disabled={startIndex + visibleCount >= places.length}>
          <ChevronRight/>
        </button>
      </div>
      </div>
    </section>
  );
};

export default Destinations;
