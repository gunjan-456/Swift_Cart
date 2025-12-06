import React from 'react'
import { Link } from 'react-router-dom'


export default function Home(){
return (
<div className="container mx-auto px-6 py-12">
<section className="hero text-center py-16 rounded-lg" style={{background: 'linear-gradient(120deg,#ffb6c1,#ffe6e6)'}}>
<h1 className="text-4xl font-bold text-pink-600">Welcome to SwiftCart</h1>
<p className="mt-4 text-gray-700">Shop smarter with India’s most loved online store</p>
<Link to="/products" className="mt-6 inline-block bg-pink-600 text-white px-6 py-3 rounded-full font-semibold">Explore Products</Link>
</section>


<section className="mt-10">
<h2 className="text-2xl font-semibold mb-4">Shop by Category</h2>
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
<div className="bg-white p-6 rounded-lg shadow text-center">Fashion</div>
<div className="bg-white p-6 rounded-lg shadow text-center">Electronics</div>
<div className="bg-white p-6 rounded-lg shadow text-center">Home</div>
<div className="bg-white p-6 rounded-lg shadow text-center">Groceries</div>
</div>
</section>
</div>
)
}