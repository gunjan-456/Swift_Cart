import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../Utils/CartSlice'


export default configureStore({
reducer: {
cart: cartReducer,
}
})