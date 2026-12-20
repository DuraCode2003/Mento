'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/config/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-card" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="shrink-0 rounded-sm py-1" onClick={() => setOpen(false)}>
          <Image src="/images/mento-logo.png" alt="Mento home" width={377} height={106} priority className="h-7 w-auto lg:h-9" />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current(href) ? 'page' : undefined}
              className={`border-b-2 py-1 text-label-lg transition-colors ${current(href) ? 'border-accent text-primary' : 'border-transparent text-body hover:text-primary'}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="inline-flex min-h-11 items-center rounded-base bg-secondary px-4 text-label text-white transition-colors hover:bg-primary lg:px-6 lg:text-label-lg">
            Talk to Our Team
          </Link>
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}
            className="inline-flex size-11 items-center justify-center rounded-base border border-outline text-ink hover:bg-tinted lg:hidden">
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-outline bg-card px-6 py-2 lg:hidden">
        {[...navigation, { href: '/faqs', label: 'FAQs' }].map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={current(href) ? 'page' : undefined}
            className={`flex min-h-12 items-center border-b border-outline text-label-lg last:border-0 ${current(href) ? 'text-secondary' : 'text-ink'}`}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
