import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { productData } from '../data'
import { ShopContext } from '../Components/ShopContext'
const ProductDetail = () => {
  const {addToCart} = useContext (ShopContext)
  const { id } = useParams()
  const product = productData.find((product) => product.id === parseInt(id))
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
        {/*  */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
          <div data-aos='fade-up' data-aos-delay='900'>
            <img src={product.img} alt="" className='w-full h-96 md:w-[390px] md:h-[390px] lg:w-[490px] lg:h-[490px] rounded-lg shadow cursor-pointer hover:scale-95 duration-300 transition-all' />
          </div>
          <div className='flex flex-col justify-center items-start space-y-4'>
            <h3 className='font-group' data-aos='fade-up' data-aos-delay='300'>{product.title}</h3>
            <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>{product.desc}</p>
            <div className='flex justify-between items-center space-x-5' data-aos='fade-up' data-aos-delay='1200'>
              <h5 className='price' data-aos='fade-up' data-aos-delay='900'>${product.price}</h5>
              <button className='order' onClick={()=> addToCart(product, id)}>order now</button>
            </div>
          </div>

        </div>
      </main>
    </section>
  )
}

export default ProductDetail