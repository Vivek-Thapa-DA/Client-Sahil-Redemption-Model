import React from 'react'

export default function BrandCard({brand}:{brand:any}){
  return (
    <div className="card p-4 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="h-12 bg-white/60 rounded-md flex items-center justify-center">Logo</div>
      <div className="mt-3 font-semibold">{brand.name}</div>
      <div className="text-sm text-slate-500 mt-1">Start from ₹{brand.starting}</div>
      <div className="mt-3 text-xs inline-block px-2 py-1 bg-primary/10 text-primary rounded">{brand.category}</div>
    </div>
  )
}
