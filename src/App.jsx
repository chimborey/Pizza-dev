import React, { useEffect } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Home from './Page/Home'
import ProductList from './Components/ProductList'
import ProductDetail from './Page/ProductDetail'
import About from './Page/About'
import Reviews from './Page/Reviews'
import Faq from './Page/Faq'
import Header from './Page/Header'
import Footer from './Page/Footer'
import Cart from './Page/Cart'
import { ToastContainer } from 'react-toastify'
const App = () => {
  // AOS
  useEffect (()=>{
    AOS.init({
      duration : 1000,
      offset: 100,
      once : false
    })
  }, [])
  return (
    <BrowserRouter>
    <ToastContainer />
    <Header />
    <Routes>
      <Route path='/' element ={<Home />}></Route>
      <Route path='/product' element ={<ProductList />}></Route>
      <Route path='/product/:id' element ={<ProductDetail />}></Route>
      <Route path='/cart' element = {<Cart />}></Route>
      <Route path='/about' element ={<About />}></Route>
      <Route path='/reviews' element ={<Reviews />}></Route>
      <Route path='/faq' element ={<Faq />}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App