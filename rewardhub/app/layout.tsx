import './globals.css'
import React from 'react'
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Acewands Pvt. Ltd — Voucher Marketplace',
  description: 'Acewands corporate voucher gateway for employee rewards and premium brand offers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-b from-violet-50 via-amber-50 to-white">
          {children}
        </div>
      </body>
    </html>
  )
}
