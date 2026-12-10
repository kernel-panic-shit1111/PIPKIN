import { NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation/schemas';
import { findCaregiverByEmail } from '@/lib/database/repositories';
import { issueSessionCookie, verifyPassword } from '@/lib/auth/session';
import { checkRateLimit } from '@/lib/auth/rate-limit';

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? 'local';
    const rate = checkRateLimit(`login:${ip}`, 15, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many sign-in attempts. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? 'Please enter your email and password.';
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const caregiverRow = await findCaregiverByEmail(parsed.data.email);
    if (!caregiverRow || !verifyPassword(parsed.data.password, caregiverRow.password_hash)) {
      return NextResponse.json(
        { error: 'Email or password did not match. Please check and try again.' },
        { status: 401 },
      );
    }

    await issueSessionCookie(caregiverRow.id);

    return NextResponse.json({
      caregiver: {
        id: caregiverRow.id,
        email: caregiverRow.email,
        createdAt: caregiverRow.created_at,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'We could not sign you in right now. Please try again.' },
      { status: 500 },
    );
  }
}
