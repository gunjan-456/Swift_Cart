import { createSlice } from '@reduxjs/toolkit'


const initialState = {
items: JSON.parse(localStorage.getItem('swiftcart_items') || '[]')
}


const cartSlice = createSlice({
name: 'cart',
initialState,
reducers: {
addItem(state, action) {
const item = action.payload
const existing = state.items.find(i => i.id === item.id)
if (existing) {
existing.qty += 1
} else {
state.items.push({ ...item, qty: 1 })
}
localStorage.setItem('swiftcart_items', JSON.stringify(state.items))
},
increaseQty(state, action) {
const id = action.payload
const item = state.items.find(i => i.id === id)
if (item) item.qty += 1
localStorage.setItem('swiftcart_items', JSON.stringify(state.items))
},
decreaseQty(state, action) {
    const id = action.payload
const item = state.items.find(i => i.id === id)
if (item) item.qty -= 1
if (item && item.qty <= 0) {
state.items = state.items.filter(i => i.id !== id)
}
localStorage.setItem('swiftcart_items', JSON.stringify(state.items))
},
removeItem(state, action) {
const id = action.payload
state.items = state.items.filter(i => i.id !== id)
localStorage.setItem('swiftcart_items', JSON.stringify(state.items))
},
clearCart(state) {
state.items = []
localStorage.removeItem('swiftcart_items')
}
}
})


export const { addItem, increaseQty, decreaseQty, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer