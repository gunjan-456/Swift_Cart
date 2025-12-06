import React, { useState } from 'react'
import productsData from '../data/products'
import ProductCard from '../Components/ProductCard'


export default function Products(){
const [query, setQuery] = useState('')
const [minPrice, setMinPrice] = useState('')
const [maxPrice, setMaxPrice] = useState('')


const filtered = productsData.filter(p =>
p.name.toLowerCase().includes(query.toLowerCase()) &&
(minPrice === '' || p.price >= Number(minPrice)) &&
(maxPrice === '' || p.price <= Number(maxPrice))
)


return (
<div className="container mx-auto px-6 py-10">
<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
<input className="border p-2 rounded-md w-full md:w-1/3" placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)} />
<div className="flex gap-2">
<input className="border p-2 rounded-md w-24" placeholder="Min" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
<input className="border p-2 rounded-md w-24" placeholder="Max" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
{filtered.map(p => <ProductCard key={p.id} product={p} />)}
</div>
</div>
)
}