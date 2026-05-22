"use client"
import React from 'react'

const steps = [
  'Receive company voucher code',
  'Login or redeem access token',
  'Browse brands',
  'Select voucher amount',
  'Instant voucher delivery'
]

export default function HowItWorks(){
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-6">How it Works</h3>
      <div className="grid md:grid-cols-5 gap-4">
        {steps.map((s, i) => (
          <div key={s} className="card p-4 text-center transition-transform duration-200 hover:-translate-y-1">
            <div className="text-primary font-bold">Step {i+1}</div>
            <div className="mt-2 text-sm text-slate-600">{s}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
