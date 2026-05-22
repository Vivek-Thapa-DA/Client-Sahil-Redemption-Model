"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '../../components/Header'
import BrandCard from '../../components/BrandCard'

const mock = new Array(12).fill(0).map((_, i) => ({
  id: i,
  name: `Brand ${i + 1}`,
  starting: 100,
  category: 'Shopping'
}))

export default function BrandsPage() {
  const [code, setCode] = useState<string | null>(null)

  useEffect(() => {
    setCode(localStorage.getItem('rewardhub_code'))
  }, [])

  return (
    <div>
      <Header />
      <div className="container py-12">
        <div className="mb-8 rounded-3xl bg-slate-950/95 p-6 text-white shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Voucher code</p>
              <h1 className="mt-2 text-3xl font-semibold">{code || 'No code entered yet'}</h1>
            </div>
            {!code ? (
              <Link href="/" className="rounded-2xl bg-white px-5 py-3 text-slate-900 font-semibold">Enter Code</Link>
            ) : (
              <span className="rounded-2xl bg-white/10 px-4 py-2 text-slate-300">Code confirmed</span>
            )}
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-6">Brand Marketplace</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mock.map(b => (
            <BrandCard key={b.id} brand={b} />
          ))}
        </div>
      </div>
    </div>
  )
}
