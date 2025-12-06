import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Signup from './pages/Signup'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


export default function App(){
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<main className="flex-1">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/products" element={<Products/>} />
<Route path="/cart" element={<Cart/>} />
<Route path="/contact" element={<Contact/>} />
<Route path="/profile" element={<Profile/>} />
<Route path="/signup" element={<Signup/>} />
</Routes>
</main>
<Footer />
</div>
)
}