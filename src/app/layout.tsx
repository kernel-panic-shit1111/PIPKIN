import type { Metadata } from 'next';
import { Atkinson_Hyperlegible } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { isClerkConfigured, PIPKIN_CLERK_APPEARANCE } from '@/lib/auth/clerk-config';
import './globals.css';

const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Pipkin — Everyday learning, at your own pace',
    template: '%s | Pipkin',
  },
  description:
    'Pipkin is a calm, inclusive learning website for children to explore foundational concepts, everyday routines, communication, feelings, and stories at their own pace.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clerkEnabled = isClerkConfigured();

  return (
    <html lang="en" className={atkinson.variable}>
      <body>
        <a href="#main-content" className="pipkin-skip-link">
          Skip to main content
        </a>
        {clerkEnabled ? (
          <ClerkProvider
            appearance={PIPKIN_CLERK_APPEARANCE}
            signInUrl="/sign-in"
            signUpUrl="/sign-up"
            signInFallbackRedirectUrl="/caregiver"
            signUpFallbackRedirectUrl="/caregiver/learners/new"
          >
            {children}
          </ClerkProvider>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
