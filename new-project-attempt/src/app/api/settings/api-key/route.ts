import { NextResponse } from 'next/server';

// GET - Retrieve the current API key (or its existence)
export async function GET(request: Request) {
  // Real implementation: Get user, find their key, return a masked version or just whether it exists.
  return NextResponse.json({
    hasApiKey: true,
    maskedKey: "sk-or-...-1234",
  });
}

// POST - Add or update an API key
export async function POST(request: Request) {
  // Real implementation: Get user, get new key from body, encrypt it, save to DB.
  const { apiKey } = await request.json();
  console.log(`Saving API key starting with: ${apiKey.substring(0, 7)}`);

  return NextResponse.json({
    success: true,
    message: "API key saved successfully.",
  });
}

// DELETE - Remove an API key
export async function DELETE(request: Request) {
  // Real implementation: Get user, delete their key from the DB.
  console.log("Deleting API key.");

  return NextResponse.json({
    success: true,
    message: "API key deleted successfully.",
  });
}
