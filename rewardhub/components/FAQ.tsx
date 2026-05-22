import React from 'react'

const faqs = [
  {q: 'How do I redeem a voucher?', a: 'Enter your code and pick a brand.'},
  {q: 'Can I use multiple brands?', a: 'Yes, vouchers are multi-brand.'}
]

export default function FAQ(){
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-4">FAQ</h3>
      <div className="grid gap-3">
        {faqs.map(f => (
          <details key={f.q} className="card p-4">
            <summary className="font-medium">{f.q}</summary>
            <div className="mt-2 text-slate-600">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  )
}
