import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import CartItem from '../Components/CartItem'
import { clearCart } from '../Utils/CartSlice'


export default function Cart(){
const items = useSelector(s=>s.cart.items)
const dispatch = useDispatch()
const grandTotal = items.reduce((s,i)=>s + i.qty*i.price, 0)


return (
<div className="container mx-auto px-6 py-10">
<h2 className="text-2xl font-semibold mb-6">Your Shopping Cart</h2>


{items.length === 0 ? (
<div className="bg-white p-8 rounded shadow text-center">
<p>Your cart is empty.</p>
<a href="/products" className="mt-4 inline-block bg-pink-600 text-white px-4 py-2 rounded">Shop Products</a>
</div>
) : (
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
<div className="lg:col-span-2 space-y-4">
{items.map(i => <CartItem key={i.id} item={i} />)}
</div>
<aside className="bg-white p-6 rounded shadow">
<h3 className="font-semibold">Order Summary</h3>
<div className="mt-4 flex justify-between"><span>Items</span><span>{items.length}</span></div>
<div className="mt-2 flex justify-between"><span>Grand Total</span><span className="font-bold">₹{grandTotal.toLocaleString()}</span></div>
<button className="mt-6 w-full bg-pink-600 text-white py-2 rounded" onClick={()=>alert('Proceed to checkout (not implemented)')}>Checkout</button>
<button className="mt-3 w-full border py-2 rounded" onClick={()=>dispatch(clearCart())}>Clear Cart</button>
</aside>
</div>
)}
</div>
)
}