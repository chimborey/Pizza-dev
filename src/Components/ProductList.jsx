import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { Link } from 'react-router-dom'

const ProductList = () => {
  const { products, addToCart } = useContext(ShopContext)
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-12 container'>
        {/* products-center */}
        <div className='flex flex-col justify-center items-center space-y-3'>
          <h3 className="font-group" data-aos='fade-up' data-aos-delay='300'>our products</h3>
          <p className="font-desc" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur, molestias quisquam? Blanditiis quis ratione, iusto perferendis qui cupiditate labore laboriosam quidem at, molestiae quisquam enim est quos commodi quasi possimus facilis ex, id quaerat vel iste voluptatem. Esse dolorem quisquam dicta id ex praesentium ab sint, sed accusantium repudiandae.</p>
        </div>
        {/* products-grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7'>
          {
            products.map((product) => {
              const { id, img, title, desc, price } = product
              return (
                <div key={id} data-aos='fade-up' data-aos-delay='900'>
                  <div className='w-full overflow-hidden cursor-pointer hover:-translate-y-3 duration-300 transition-all shadow rounded-lg'>
                    <Link to={`/product/${product.id}`}>
                      <img src={img} alt="" className='w-full h-48 hover:scale-110 duration-300 transition-all' />
                    </Link>
                    <div className='flex flex-col justify-center items-center space-y-4 px-4 py-4'>
                      <h3 className='font-group'>{title}</h3>
                      <p className='font-desc'>{desc}</p>
                      <div className='flex justify-between items-center space-x-5'>
                        <h5 className='price'>${price}</h5>
                        <button className='order' onClick={()=> addToCart(product)}>order now</button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </main>
    </section>
  )
}

export default ProductList