import React from 'react'


export default function Contact(){
return (
<div className="container mx-auto px-6 py-10">
<h2 className="text-2xl font-semibold mb-6">Contact Us</h2>
<div className="bg-white rounded-lg p-6 shadow grid md:grid-cols-2 gap-6">
<form className="space-y-3">
<input className="w-full border p-2 rounded" placeholder="Full Name" />
<input className="w-full border p-2 rounded" placeholder="Email" />
<input className="w-full border p-2 rounded" placeholder="Phone" />
<input className="w-full border p-2 rounded" placeholder="Address" />
<textarea className="w-full border p-2 rounded" placeholder="Message" rows="4"></textarea>
<button className="bg-pink-600 text-white px-4 py-2 rounded">Send Message</button>
</form>


<div className="bg-pink-50 p-4 rounded">
<h3 className="text-pink-600 font-semibold">SwiftCart Address</h3>
<p className="mt-2">🗺️ 101 SwiftCart Avenue, Downtown Tech Park, Bengaluru, Karnataka 560001, India</p>
<p className="mt-2">📞 <a href="tel:9876543210" className="text-pink-600">9876543210</a></p>
<p className="mt-2">✉️ <a href="mailto:support@swiftcart.com" className="text-pink-600">support@swiftcart.com</a></p>
<p className="mt-3"><strong>Working Hours:</strong> 09:00 AM - 07:00 PM, Mon-Sat</p>
</div>
</div>
</div>
)
}