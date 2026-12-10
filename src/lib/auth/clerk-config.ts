export function isClerkPublishableKeySet(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() ?? '';
  return pk.startsWith('pk_') && !pk.includes('replace-with');
}

export function isClerkConfigured(): boolean {
  const sk = process.env.CLERK_SECRET_KEY?.trim() ?? '';
  return isClerkPublishableKeySet() && sk.startsWith('sk_') && !sk.includes('replace-with');
}

export const PIPKIN_CLERK_APPEARANCE = {
  variables: {
    colorPrimary: '#2E5A4B',
    colorBackground: '#FFFFFF',
    colorText: '#202723',
    colorTextSecondary: '#535E57',
    colorInputBackground: '#FFFFFF',
    colorInputText: '#202723',
    colorDanger: '#A33B32',
    borderRadius: '10px',
    fontFamily: 'var(--font-atkinson), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  elements: {
    card: 'border border-[#D9DDD6] shadow-none rounded-[16px]',
    formButtonPrimary:
      'bg-[#2E5A4B] hover:bg-[#24473B] text-white font-bold min-h-[46px] shadow-none',
    formFieldInput: 'border-[#B8C0B4] min-h-[46px] focus:border-[#1B5E9A]',
    footerActionLink: 'text-[#2E5A4B] font-bold hover:text-[#24473B]',
    socialButtonsBlockButton: 'border-[#B8C0B4] min-h-[46px] text-[#202723] font-bold',
  },
};
