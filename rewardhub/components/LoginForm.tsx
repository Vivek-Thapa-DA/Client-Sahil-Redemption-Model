import React from 'react'

export default function LoginForm(){
  return (
    <form className="space-y-4">
      <div>
        <label className="text-sm">Email</label>
        <input className="mt-1 w-full p-3 border rounded-md" type="email" />
      </div>
      <div>
        <label className="text-sm">Password</label>
        <input className="mt-1 w-full p-3 border rounded-md" type="password" />
      </div>
      <div className="flex gap-2">
        <button className="flex-1 py-3 rounded-md bg-primary text-white">Login</button>
        <button type="button" className="flex-1 py-3 rounded-md border">Login with Token</button>
      </div>
    </form>
  )
}
