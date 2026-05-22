import React from 'react'
import Link from 'next/link'
import Header from '../../components/Header'
import LoginForm from '../../components/LoginForm'

export default function LoginPage() {
  return (
    <div>
      <Header />
      <div className="container py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="hidden md:block">
          <div className="card p-12">
            <h3 className="text-3xl font-bold">Welcome back to RewardHub</h3>
            <p className="mt-4 text-slate-600">Redeem vouchers instantly across your favourite brands.</p>
            <div className="mt-8">Illustration placeholder</div>
          </div>
        </div>
        <div>
          <div className="card p-8">
            <h2 className="text-2xl font-semibold mb-4">Sign in to your account</h2>
            <LoginForm />
            <p className="mt-4 text-sm text-slate-600">Or <Link href="/">return home</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
