import React from 'react'

export default function DashboardShell(){
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card p-6">Wallet Balance<br/><div className="text-2xl font-bold mt-2">₹5000</div></div>
            <div className="card p-6">Active Vouchers<br/><div className="text-2xl font-bold mt-2">12</div></div>
            <div className="card p-6">Total Redeemed<br/><div className="text-2xl font-bold mt-2">₹24000</div></div>
          </div>
          <div className="card p-6">Recent Activity (placeholder)</div>
        </div>
        <aside>
          <div className="card p-6">Sidebar (Nav placeholder)</div>
        </aside>
      </div>
    </div>
  )
}
