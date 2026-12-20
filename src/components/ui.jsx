import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const styles = {
  primary: 'bg-secondary text-white shadow-sm hover:bg-primary',
  secondary: 'border border-primary bg-card text-primary hover:bg-tinted',
  onDark: 'border border-footer-muted text-white hover:bg-footer',
};

export const buttonClass = (variant = 'primary', className = '') =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-base px-6 py-3 text-label-lg transition-colors disabled:opacity-60 ${styles[variant]} ${className}`;

export function ButtonLink({ href, variant, arrow, className, children }) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
      {arrow && <ArrowRight size={18} aria-hidden />}
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, children, as: Tag = 'h2' }) {
  return (
    <div className="flex max-w-2xl flex-col gap-2">
      <span className="eyebrow">{eyebrow}</span>
      <Tag className="h-section">{title}</Tag>
      {children && <p className="text-pretty">{children}</p>}
    </div>
  );
}

export function Accordion({ items, openFirst }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map(({ q, a }, i) => (
        <details key={q} open={openFirst && i === 0} className="group rounded-md border border-outline bg-surface">
          <summary className="flex list-none items-center justify-between gap-4 rounded-md p-5 text-title text-ink lg:p-6">
            {q}
            <ChevronDown size={22} aria-hidden className="shrink-0 text-secondary transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 lg:px-6 lg:pb-6">{a}</p>
        </details>
      ))}
    </div>
  );
}

export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
