import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { ShopContext } from './ShopContext';
const Navbar = () => {
  // cart
  const {cart} = useContext (ShopContext)
  // scrolled
  const [scrolled, setScrolled] = useState (false)
  useEffect (()=>{
    const handleScroll = ()=>{
      setScrolled (window.scrollY > 50)
    }
    window.addEventListener ('scroll', handleScroll)
    return ()=>{
      window.removeEventListener ('scroll', handleScroll)
    }
  }, [])
  // click menu
  const [isOpenNav , setIsOpenNav] = useState(false)
  return (
    <section className={` w-full top-0 left-0 z-50 shadow-md backdrop-blur-3xl shadow-gray-300 fixed ${scrolled ? '' : 'bg-white dark:text-yellow-300'}`}>
      <nav className='h-14 flex justify-between items-center container' data-aos='fade-down' data-aos-delay='600'>
        {/* logo */}
        <Link to={'/'} className='font-title'>pizza <span className='text-yellow-500'>dev</span></Link>
        {/* menu */}
        <div className='py-14 hidden md:block'>
          <div className='flex justify-between items-center gap-7'>
            <Link to={'/'} className='font-text'>home</Link>
            <Link to={'/product'} className='font-text'>product</Link>
            <Link to={'/about'} className='font-text'>about</Link>
            <Link to={'/reviews'} className='font-text'>reviews</Link>
            <Link to={'/faq'} className='font-text'>faq</Link>
          </div>
        </div>
        {/* login/click/cart */}
        <div className='flex justify-between items-center space-x-3'>
          <Link to={'/cart'} className='py-4 relative font-bold'>
            <FaCartShopping className='text-2xl w-12 h-12 rounded-full bg-black text-white px-4 py-4 hover:bg-red-500 hover:text-yellow-400 duration-300 ease-in-out'/>
            <span className='absolute top-3.5 right-2 text-blue-700 text-lg'>{cart.length}</span>
          </Link>

          <button className='signUp'>sign up</button>

          <button className='py-4 md:hidden sm:block'>
            {
              isOpenNav ? 
              <MdOutlineCloseFullscreen size={25} className='text-black' onClick={()=> setIsOpenNav(!isOpenNav)}/>
              :
              <CiMenuFries size={25} className='text-black' onClick={()=> setIsOpenNav(!isOpenNav)}/>
            }
          </button>
        </div>
      </nav>
      {/* click menu */}
      <div className={` w-full absolute md:hidden py-14 transition-all duration-300 bg-white shadow shadow-gray-400 backdrop-blur-3xl ${isOpenNav ? 'left-0' : '-left-[2000px]'}`}>
          <div className='flex flex-col justify-center items-center space-y-5'>
            <Link to={'/'} className='font-text'>home</Link>
            <Link to={'/product'} className='font-text'>product</Link>
            <Link to={'/about'} className='font-text'>about</Link>
            <Link to={'/reviews'} className='font-text'>reviews</Link>
            <Link to={'/faq'} className='font-text'>faq</Link>
          </div>
        </div>
    </section>
  )
}

export default Navbar