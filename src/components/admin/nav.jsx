'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 lg:flex-col">
      {[['/admin', 'Overview'], ['/admin/leads', 'Leads'], ['/admin/marketing', 'Marketing']].map(([href, label]) => {
        const on = href === '/admin' ? path === href : path.startsWith(href);
        return <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`flex min-h-11 items-center rounded-base px-4 text-label-lg ${on ? 'bg-primary text-white' : 'text-footer-muted hover:bg-primary hover:text-white'}`}>{label}</Link>;
      })}
    </nav>
  );
}
