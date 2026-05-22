import { NextResponse } from 'next/server'

export async function GET() {
  // Return mock brands
  const brands = [
    { id: 1, name: 'Amazon' },
    { id: 2, name: 'Flipkart' }
  ]
  return NextResponse.json({ brands })
}
