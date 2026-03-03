import React from 'react'
import Hero from '../Components/Hero'
import ProductList from '../Components/ProductList'
import AboutUs from '../Components/AboutUs'
import ReviewsUs from '../Components/ReviewsUs'
import FaqUs from '../Components/FaqUs'

const Home = () => {
  return (
    <main>
      <Hero />
      <ProductList />
      <AboutUs />
      <ReviewsUs />
      <FaqUs />
    </main>
  )
}

export default Home