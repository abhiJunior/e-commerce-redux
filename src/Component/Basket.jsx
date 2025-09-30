import React from 'react'

import { useSelector } from 'react-redux'

function Basket() {
    const {cartItems} = useSelector((store)=>store.cartState)
    const totalcartValue = Math.floor(Object.values(cartItems).reduce((acc,item)=>{
        acc += (item.product.price * item.count)
        return acc
    },0))
  return (
    <>
        {
            totalcartValue ? (
                <div className=' fixed bottom-5 right-3'>
                    <div className=' bg-sky-400 text-white p-2'>
                        Basket ₹{totalcartValue}
                    </div>
                </div>
            ) : (null)
        }
    </>
    
  )
}

export default Basket
