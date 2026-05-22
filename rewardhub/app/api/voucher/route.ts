import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  // Placeholder: redeem voucher
  const body = await request.json()
  return NextResponse.json({ ok: true, voucher: { code: 'VH-1234-AB', pin: '7890', amount: body.amount || 100 } })
}
