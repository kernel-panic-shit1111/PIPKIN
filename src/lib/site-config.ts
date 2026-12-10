export const SITE_NAME = 'Pipkin';
export const SITE_TAGLINE = 'Everyday learning, at your own pace';
export const SITE_DESCRIPTION =
  'Pipkin is an inclusive, calm learning website for children to explore foundational concepts, everyday routines, speaking communication tiles, feelings, and illustrated stories at their own pace.';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) {
    return raw.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
}
