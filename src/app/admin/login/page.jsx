import Image from 'next/image';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/forms';
import { getAdmin } from '@/lib/admin';

export const metadata = { title: 'Sign in' };

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="flex w-full max-w-md flex-col gap-6 rounded-lg border border-outline bg-card p-8 shadow-sm">
        <Image src="/images/mento-logo.png" alt="Mento" width={377} height={106} priority className="h-9 w-auto self-start" />
        <div><h1 className="font-display text-headline-sm text-ink">Staff sign-in</h1><p className="text-body-sm">For authorised Mento staff only.</p></div>
        <LoginForm />
      </div>
    </main>
  );
}
