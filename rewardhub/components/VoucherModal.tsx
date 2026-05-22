import React from 'react'

export default function VoucherModal(){
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <div className="text-lg font-semibold">Voucher Generated Successfully</div>
        <div className="mt-4 card p-4">
          <div className="font-bold">Brand Name</div>
          <div className="mt-2">Code: ABCD-1234</div>
          <div className="mt-1">PIN: 9876</div>
        </div>
        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-4 py-2 rounded bg-slate-100">Copy Code</button>
          <button className="px-4 py-2 rounded bg-primary text-white">Done</button>
        </div>
      </div>
    </div>
  )
}
