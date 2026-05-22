import React from 'react'

const logos = ['Amazon','Flipkart','Myntra','Swiggy','Dominos','Croma','Lifestyle','BigBasket','Uber','PVR','Apple','Nike']

export default function BrandCarousel(){
  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold mb-4">Trusted by</h3>
      <div className="flex gap-6 overflow-x-auto">
        {logos.map((l)=> (
          <div key={l} className="min-w-[120px] h-16 bg-white/60 rounded-lg flex items-center justify-center shadow-sm">{l}</div>
        ))}
      </div>
    </div>
  )
}
