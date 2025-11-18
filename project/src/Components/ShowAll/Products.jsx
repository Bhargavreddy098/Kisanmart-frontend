import React from 'react'
import ProductsPage from './ProductsPage'
import FarmerEcommers from './FarmerEcommers '
// import TrendingProducts from './TrendingProducts '
import Brand from '../home/Brand'

const Products = () => {
  return (
    <div>
      <ProductsPage/>
      <Brand/>
      <FarmerEcommers/>
      {/* <TrendingProducts/> */}
    </div>
  )
}

export default Products
