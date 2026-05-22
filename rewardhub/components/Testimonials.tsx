import React from 'react'

const mocks = [
  {name: 'Rohit K', quote: 'Seamless experience for our employees.'},
  {name: 'Maya S', quote: 'Fast redemptions and great UX.'}
]

export default function Testimonials(){
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-4">What our users say</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        {mocks.map(m => (
          <div key={m.name} className="card p-4">
            <div className="text-slate-700">“{m.quote}”</div>
            <div className="mt-3 text-sm text-slate-500">— {m.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
