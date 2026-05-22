import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-violet-900 via-purple-700 to-amber-500 text-white py-4 shadow-xl shadow-violet-500/20">
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4">
          <div className="relative h-12 w-12 rounded-full overflow-hidden bg-white/10 border border-white/20">
            <Image src="/acewands-logo.png" alt="Acewands logo" fill className="object-cover" priority />
          </div>
          <div>
            <div className="font-semibold text-xl">Acewands Pvt. Ltd</div>
            <div className="text-sm text-white/80">Where every idea turns into magic</div>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/brands" className="text-white/90 hover:text-white">Brands</Link>
          <Link href="/dashboard" className="text-white/90 hover:text-white">Dashboard</Link>
          <Link href="/login" className="text-white/90 hover:text-white">Login</Link>
        </nav>
      </div>
    </header>
  )
}

