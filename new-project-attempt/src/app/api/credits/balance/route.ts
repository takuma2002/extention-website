import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // In a real implementation, you would:
  // 1. Get the user session from Supabase.
  // 2. Query the 'credits' table for the user's balance.
  // 3. Return the balance.

  // For now, return a dummy balance.
  const dummyBalance = {
    balance: 150,
    lastUpdated: new Date().toISOString(),
  };

  return NextResponse.json(dummyBalance);
}
