import React,{useContext}from 'react';
import { CartContext } from '../Context/cartContext';
import { Link } from 'react-router-dom';
import Counter from './Counter';
import { addcartItems } from '../Store/cartSlice';
import { useDispatch,useSelector } from 'react-redux';


function ProductCard({product}) {
  const {cartItems} = useSelector((store)=>store.cartState)
  const dispatch = useDispatch()
  const handleAddtoCart = (product,countDelta)=>{
    dispatch(addcartItems({product,countDelta}))
  }
  const handleCountChange = (product) =>(countDelta)=>{
    
    dispatch(addcartItems({product,countDelta}))
  }

  return (
    <div
      className="relative w-60 h-60 rounded bg-cover bg-center"
      style={{
        backgroundImage: `url(${product.image})`,
      }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-serif">
        <Link to={`/productdetail/${product.id}`}>{product.title}</Link>
        {
          !cartItems[product.id]?.count ? 
          (
              <button type="button" className='bg-white rounded text-black p-2 cursor-pointer' onClick={()=>handleAddtoCart(product,1)}>Add to Cart</button>
          )
          : (
              <Counter handleCountChange={handleCountChange(product)} value = {cartItems[product.id]?.count}/>
          )
        }
        
        
      </div>
      <div className='absolute bottom-2 left-2 '>₹ {product.price}</div>
    </div>
  );
}

export default ProductCard;
