import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req: Request) {
  try {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO_EMAIL = process.env.TO_EMAIL;

    // 🔐 Guard env vars (CRITICAL)
    if (!RESEND_API_KEY || !TO_EMAIL) {
      console.error('Missing environment variables');
      return NextResponse.json(
        { error: 'Server email configuration missing' },
        { status: 500 }
      );
    }

    const resend = new Resend(RESEND_API_KEY);

    const body = await req.json();
    const { name, email, phone, course, state, timeSlot } = body;

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Regional Academy Enquiry <onboarding@resend.dev>',
      to: [TO_EMAIL],
      subject: `New Admission Enquiry from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #5b72ee;">New Student Enquiry</h2>
          <p>You have received a new enquiry from the Regional Academy website.</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Name</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${email}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Course</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${course || '-'}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">State</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${state || '-'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Preferred Time</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${timeSlot || '-'}</td>
            </tr>
          </table>

          <p style="margin-top: 20px; color: #888; font-size: 12px;">
            This email was sent from the Regional Academy Enquiry Form.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      message: 'Enquiry submitted successfully',
      data,
    });
  } catch (error: any) {
    console.error('Server Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
