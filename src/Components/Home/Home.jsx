import React from 'react'
import Hero from './Hero/Hero'
import Destinations from './Destinations/Destinations'
import Blog from './Blog/Blog'
import Trip from './Trip/Trip'
const Home = () => {
  return (
    <div>
        <Hero/>
        <Destinations/>
        <Blog/>
        <Trip/>
    </div>
  )
}

export default Home