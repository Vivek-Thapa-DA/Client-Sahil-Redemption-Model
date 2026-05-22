import { NextResponse } from 'next/server'

export async function GET() {
  const tx = [{ id: 1, amount: 250, status: 'success' }]
  return NextResponse.json({ transactions: tx })
}
