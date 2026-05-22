import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  // Placeholder: Accepts {email,password}
  const body = await request.json()
  return NextResponse.json({ ok: true, token: 'mock-token', user: { email: body.email, role: 'client_user' } })
}
