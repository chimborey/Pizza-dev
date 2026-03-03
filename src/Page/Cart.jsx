import React, { useContext } from 'react'
import { ShopContext } from '../Components/ShopContext'
import { TbTrashFilled } from "react-icons/tb";
import CartItems from '../Components/CartItems';
import { FaBasketShopping } from "react-icons/fa6";
const Cart = () => {
  const { cart, quantity, total, clearCart } = useContext(ShopContext)
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
        {/* cart */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* cart-left */}
          <div className='flex flex-col space-y-4' data-aos='fade-right' data-aos-delay='600'>
            {/* left01 */}
            <div className='flex justify-between items-center border-b-2 border-blue-400 py-3'>
              <h3 className="font-group" data-aos='zoom-in' data-aos-delay='900'>shopping Cart</h3>
              <span className='span-group' data-aos='zoom-in' data-aos-delay='1200'>items: ({quantity})</span>
              <TbTrashFilled size={25} className='text-red-700 cursor-not-allowed' onClick={clearCart} data-aos='zoom-in' data-aos-delay='1500' />
            </div>
            {/* left02 */}
            <div className='flex justify-between items-center border-b-2 border-blue-400 py-3'>
              <h5 className="font-group" data-aos='zoom-in' data-aos-delay='900'>product</h5>
              <h5 className="font-group" data-aos='zoom-in' data-aos-delay='1200'>quantity</h5>
              <h5 className="font-group" data-aos='zoom-in' data-aos-delay='1500'>price</h5>
              <h5 className="font-group" data-aos='zoom-in' data-aos-delay='1800'>total</h5>
            </div>
            {/* left03 */}
            <div>
              {
                cart.length > 0 ?
                  (
                    cart.map((product) => {
                      return (<CartItems key={product} product={product} />)
                    })
                  )
                  :
                  (
                    <div className='flex justify-center items-center flex-col space-y-3'>
                      <h3 className='font-group' data-aos='zoom-in' data-aos-delay='2100'>your cart is empty</h3>
                      <FaBasketShopping size={102} className='text-gray-300' data-aos='zoom-in' data-aos-delay='2400' />
                    </div>
                  )
              }
            </div>
          </div>
          {/* cart-right */}
          <div data-aos='fade-left' data-aos-delay='600'>
            <div className='w-full relative h-96 px-4 py-4 bg-blue-200 space-y-4 rounded-lg hover:scale-95 duration-300 transition-all shadow'>
              {/* right01 */}
              <div className='flex justify-between items-center border-b-2 border-blue-400 py-3' data-aos='zoom-in' data-aos-delay='600'>
                <h3 className="font-group">cart summary</h3>
                <h3 className="font-group">pizza <span className='text-yellow-500'>dev</span></h3>
              </div>
              {/* right02 */}
              <div className='flex justify-between items-center' data-aos='zoom-in' data-aos-delay='900'>
                <span className='span-group'>items:</span>
                <span>{quantity}</span>
              </div>
              {/* right03 */}
              <div className='flex justify-between items-center' data-aos='zoom-in' data-aos-delay='1200'>
                <span className='span-group'>subtotal:</span>
                <span>${isNaN(total) ? 0 : total}</span>
              </div>
              {/* right04 */}
              <div className='flex justify-between items-center' data-aos='zoom-in' data-aos-delay='1800'>
                <span className='span-group'>delivery:</span>
                <span className='price'>free</span>
              </div>
              {/* right05 */}
              <div className='flex justify-between items-center' data-aos='zoom-in' data-aos-delay='2100'>
                <span className='span-group'>total:</span>
                <span>${isNaN(total) ? 0 : total}</span>
              </div>
              {/* right06 */} 
              <div className='absolute flex justify-cente items-center left-[25%] sm:left-[29%] md:left-[37%] lg:left-[31%] bottom-0 mx-auto'>
                <button className='btn mx-auto' data-aos='zoom-in' data-aos-delay='2400'>checkout</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Cart