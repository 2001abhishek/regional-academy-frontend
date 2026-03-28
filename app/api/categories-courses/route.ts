import { NextResponse } from 'next/server';
import { BACKEND_API_BASE } from '@/lib/api/config';

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_API_BASE}/categories-courses`);
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in category courses route handler:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
