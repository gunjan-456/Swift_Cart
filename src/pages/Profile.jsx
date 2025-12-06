import React from 'react'


export default function Profile(){
return (
<div className="container mx-auto px-6 py-10">
<div className="bg-white p-8 rounded shadow text-center">
<img src="https://via.placeholder.com/120" className="mx-auto rounded-full" alt="user" />
<h3 className="mt-4 font-semibold">Gunjan Singh</h3>
<p className="text-sm">gunjan@example.com</p>
<p className="text-sm mt-1">Member Since: 2024</p>
<button className="mt-4 bg-pink-600 text-white px-4 py-2 rounded">Log Out</button>
</div>
</div>
)
}