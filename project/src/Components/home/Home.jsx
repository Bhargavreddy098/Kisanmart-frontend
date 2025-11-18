import React from 'react'
import Herosection from './HeroSection '
import Brand from './Brand'
import Bestoffers from './Bestoffers'
import Category from './Category'
import FarmerEcommers from './FarmerEcommers'
const Home = () => {
  return (
    <div>
      <Herosection/>
      <Brand/>
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Category />
      </div>
      <FarmerEcommers/>
      <Bestoffers/>
    </div>
  )
}

export default Home
