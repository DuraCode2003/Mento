import Image from 'next/image';
import AdminNav from '@/components/admin/nav';
import { requireAdmin } from '@/lib/admin';
import { signOut } from '../actions';

export default async function DashboardLayout({ children }) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
      <header className="on-dark flex flex-wrap items-center justify-between gap-3 bg-footer p-4 text-footer-muted lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-8 lg:p-5">
        <Image src="/images/mento-logo-reversed.png" alt="Mento admin" width={243} height={71} className="h-8 w-auto self-start" />
        <AdminNav />
        <div className="flex items-center gap-3 text-body-sm lg:mt-auto lg:flex-col lg:items-start">
          <span className="hidden break-all lg:block">{admin.name}</span>
          <form action={signOut}><button className="min-h-11 rounded-base border border-footer-muted px-4 text-label text-white hover:bg-primary">Sign Out</button></form>
        </div>
      </header>
      <main className="flex min-w-0 flex-col gap-6 p-4 lg:p-8">{children}</main>
    </div>
  );
}
