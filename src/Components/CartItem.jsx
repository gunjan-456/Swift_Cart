import React from 'react'
import { useDispatch } from 'react-redux'
import { increaseQty, decreaseQty, removeItem } from '../Utils/CartSlice'


export default function CartItem({item}){
const dispatch = useDispatch()
return (
<div className="flex items-center gap-4 bg-white p-4 rounded shadow">
<img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
<div className="flex-1">
<h4 className="font-semibold">{item.name}</h4>
<p className="text-sm text-gray-500">Price: ₹{item.price}</p>
<div className="mt-2 flex items-center gap-2">
<button className="px-3 py-1 rounded border" onClick={()=>dispatch(decreaseQty(item.id))}>−</button>
<span className="px-3">{item.qty}</span>
<button className="px-3 py-1 rounded border" onClick={()=>dispatch(increaseQty(item.id))}>+</button>
</div>
</div>
<div className="text-right">
<p className="font-bold">₹{(item.price * item.qty).toLocaleString()}</p>
<button className="text-sm text-red-500 mt-2" onClick={()=>dispatch(removeItem(item.id))}>Remove</button>
</div>
</div>
)
}