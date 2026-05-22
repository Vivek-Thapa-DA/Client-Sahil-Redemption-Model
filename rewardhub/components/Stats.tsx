import React from 'react'

const stats = [
  {label: 'Brands', value: '1000+'},
  {label: 'Users', value: '100K+'},
  {label: 'Rewards Delivered', value: '10M+'},
  {label: 'Success Rate', value: '99.9%'}
]

export default function Stats(){
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map(s => (
        <div key={s.label} className="card p-6 text-center">
          <div className="text-2xl font-bold">{s.value}</div>
          <div className="text-sm text-slate-600 mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
