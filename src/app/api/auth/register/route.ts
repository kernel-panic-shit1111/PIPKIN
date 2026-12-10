import { NextResponse } from 'next/server';
import { registerSchema } from '@/lib/validation/schemas';
import { createCaregiver, findCaregiverByEmail } from '@/lib/database/repositories';
import { hashPassword, issueSessionCookie } from '@/lib/auth/session';
import { checkRateLimit } from '@/lib/auth/rate-limit';

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? 'local';
    const rate = checkRateLimit(`register:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many account requests. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? 'Please check your email and password.';
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const existing = await findCaregiverByEmail(parsed.data.email);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please sign in instead.' },
        { status: 409 },
      );
    }

    const passwordHash = hashPassword(parsed.data.password);
    const caregiver = await createCaregiver(parsed.data.email, passwordHash);
    await issueSessionCookie(caregiver.id);

    return NextResponse.json({ caregiver }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'We could not create your account right now. Please try again.' },
      { status: 500 },
    );
  }
}
