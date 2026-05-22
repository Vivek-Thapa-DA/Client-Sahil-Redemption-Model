import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  // Placeholder: credit wallet
  const body = await request.json()
  return NextResponse.json({ ok: true, newBalance: body.amount ? 10000 + body.amount : 10000 })
}
