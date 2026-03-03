import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { TbTrashFilled } from "react-icons/tb";
const CartItems = ({product}) => {
  const {increaseQuantity, decreaseQuantity, removeFormCart} = useContext (ShopContext)
  return (
    <div className='flex items-center justify-between space-y-4'>
      {/* item01 */}
      <div className='flex space-x-2'>
        <img src={product.img} alt="" className='w-16 h-16 rounded-lg cursor-pointer hover:scale-95 duration-300 transition-all mt-3'/>
        <div className='flex flex-col mt-4'>
          <h3 className='span-group'>{product.title}</h3>
          <TbTrashFilled size={18} className='text-red-500 cursor-not-allowed' onClick={()=> removeFormCart (product.id)}/>
        </div>
      </div>
      {/* item02 */}
      <div className='flex justify-between items-center space-x-4'>
        <button className='text-2xl w-7 flex justify-center items-center h-7 px-2 py-2 rounded-full bg-red-500 text-center text-white' onClick={()=> decreaseQuantity(product.id)}>-</button>
        <button>{product.amount}</button>
        <button className='text-2xl w-7 flex justify-center items-center h-7 px-2 py-2 rounded-full bg-red-500 text-center text-white' onClick={()=> increaseQuantity(product.id)}>+</button>
      </div>
      {/* item03 */}
      <button className='text-red-500'>${product.price}</button>
      {/* item04 */}
      <button>${parseFloat(product.price * product.amount).toFixed(2)}</button>
    </div>
  )
}

export default CartItems