import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'


export default function Navbar(){
const totalQty = useSelector(state => state.cart.items.reduce((s,i)=>s+i.qty,0))


return (
<header className="bg-white shadow sticky top-0 z-50">
<div className="container mx-auto px-6 py-4 flex items-center justify-between">
<Link to="/" className="text-2xl font-bold text-pink-600">SwiftCart</Link>


<nav className="space-x-4 hidden md:flex items-center">
<NavLink to="/" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Home</NavLink>
<NavLink to="/products" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Products</NavLink>
<NavLink to="/cart" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Cart ({totalQty})</NavLink>
<NavLink to="/profile" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Profile</NavLink>
<NavLink to="/contact" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Contact</NavLink>
<NavLink to="/signup" className={({isActive})=>isActive? 'text-pink-600 font-semibold':'text-gray-700'}>Sign In</NavLink>
</nav>


<div className="md:hidden">
<Link to="/cart" className="text-gray-700">🛒 {totalQty}</Link>
</div>
</div>
</header>
)
}