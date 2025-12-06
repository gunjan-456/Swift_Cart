import React from 'react'


export default function Signup(){
return (
<div className="container mx-auto px-6 py-10">
<div className="bg-white p-8 rounded shadow max-w-md mx-auto">
<h3 className="font-semibold text-xl mb-4">Sign Up / Sign In</h3>
<input className="w-full border p-2 rounded mb-3" placeholder="Email" />
<input className="w-full border p-2 rounded mb-3" placeholder="Password" type="password" />
<button className="w-full bg-pink-600 text-white py-2 rounded">Continue</button>
</div>
</div>
)
}