import {createSlice} from '@reduxjs/toolkit';
const cartSlice=createSlice({name:'cart',initialState:{items:[]},reducers:{
addItem:(state,action)=>{const product=action.payload;const found=state.items.find(item=>item.id===product.id);if(found)found.quantity+=1;else state.items.push({...product,quantity:1});},
removeItem:(state,action)=>{const id=typeof action.payload==='object'?action.payload.id:action.payload;state.items=state.items.filter(item=>item.id!==id);},
updateQuantity:(state,action)=>{const {id,quantity}=action.payload;const item=state.items.find(p=>p.id===id);if(item){if(quantity<=0)state.items=state.items.filter(p=>p.id!==id);else item.quantity=quantity;}}
}});
export const {addItem,removeItem,updateQuantity}=cartSlice.actions;
export const selectCartItems=state=>state.cart.items;
export const selectCartCount=state=>state.cart.items.reduce((n,item)=>n+item.quantity,0);
export const selectCartTotal=state=>state.cart.items.reduce((n,item)=>n+item.price*item.quantity,0);
export default cartSlice.reducer;