import { NextResponse } from 'next/server';
import { BACKEND_API_BASE } from '@/lib/api/config';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Forward the request to the real NestJS backend
    const response = await fetch(`${BACKEND_API_BASE}/enquiry-form`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in enquiry route handler:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
