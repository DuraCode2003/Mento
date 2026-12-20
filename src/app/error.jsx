'use client';

import { buttonClass } from '@/components/ui';

export default function ErrorPage({ reset }) {
  return (
    <main className="container-page flex min-h-screen flex-col items-start justify-center gap-4 py-16">
      <h1 className="font-display text-display-sm text-ink">Something went wrong</h1>
      <p>This page did not load properly. Please try again.</p>
      <button type="button" onClick={reset} className={buttonClass()}>Try Again</button>
    </main>
  );
}
