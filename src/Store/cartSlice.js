import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name : "cart",
    initialState :{
        cartItems : {}
    },
    reducers:{
        addcartItems : (state,action)=>{
            const {product ,countDelta} = action.payload
            
            const existingItem = state.cartItems[product.id]
            

            if (existingItem){
                console.log(existingItem)
                existingItem.count += countDelta
                if (existingItem.count <= 0){
                    delete state.cartItems[product.id]
                }
            }else {
                state.cartItems[product.id] = {
                    count : countDelta,
                    product
                }
            }
        
        }
    }
})

export const {addcartItems} = cartSlice.actions
export default cartSlice.reducer