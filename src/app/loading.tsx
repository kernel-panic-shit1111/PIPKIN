export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[40vh] max-w-2xl items-center justify-center px-5 py-12"
    >
      <p className="rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] px-6 py-4 text-base font-bold text-[var(--pipkin-ink)]">
        Loading Pipkin...
      </p>
    </div>
  );
}
