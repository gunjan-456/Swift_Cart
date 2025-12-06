import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../Utils/CartSlice'


export default function ProductCard({product}){
const dispatch = useDispatch()


return (
<div className="bg-white rounded-xl shadow p-4 flex flex-col">
<img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
<h3 className="mt-3 font-semibold">{product.name}</h3>
<p className="text-pink-600 font-bold mt-1">₹{product.price.toLocaleString()}</p>
<p className="text-sm text-gray-500 mt-1">⭐ {product.rating} ({product.reviews} reviews)</p>
<div className="mt-4 flex gap-2">
<button className="btn w-full bg-pink-600 text-white py-2 rounded-md" onClick={()=>dispatch(addItem(product))}>Add to Cart</button>
<a href="/products" className="btn w-14 text-center border rounded-md py-2">🔍</a>
</div>
</div>
)
}