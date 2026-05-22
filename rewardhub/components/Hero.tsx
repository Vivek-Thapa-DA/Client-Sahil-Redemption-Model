"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Hero() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleRedeem = () => {
    if (!code.trim()) {
      setError('Please enter your voucher code first')
      return
    }
    localStorage.setItem('rewardhub_code', code.trim())
    router.push('/brands')
  }

  return (
    <section className="grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <div className="pb-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-950">Acewands Voucher Access</h1>
        </div>
        <div className="mt-4 max-w-xl">
          <p className="text-lg text-slate-600">Enter your company voucher code to unlock premium brand rewards and employee benefits.</p>
        </div>
        <div className="mt-8 max-w-xl rounded-[28px] bg-white/95 p-6 shadow-2xl ring-1 ring-amber-100">
          <div className="text-sm uppercase tracking-[0.18em] text-violet-500">Step 1 — Enter voucher code</div>
          <div className="mt-4 grid gap-4">
            <input
              value={code}
              onChange={e => {
                setCode(e.target.value)
                setError('')
              }}
              placeholder="Enter your Acewands voucher code"
              className="w-full rounded-2xl border border-violet-200 bg-violet-50 px-4 py-4 text-lg text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
            />
            {error && <div className="text-sm text-rose-500">{error}</div>}
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={handleRedeem} className="flex-1 rounded-2xl bg-violet-700 px-5 py-3 text-white font-semibold shadow-lg shadow-violet-900/10 transition hover:bg-violet-800">
                Redeem Now
              </button>
              <button
                onClick={handleRedeem}
                className="flex-1 rounded-2xl border border-violet-300 bg-white px-5 py-3 text-violet-700 transition hover:bg-violet-50"
              >
                Explore Brands
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="h-72 bg-gradient-to-br from-violet-100 via-amber-100 to-white rounded-2xl card flex items-center justify-center">
          <div className="text-slate-700 text-center px-6">Your Acewands rewards portal starts here — secure, instant, and premium.</div>
        </div>
      </div>
    </section>
  )
}
