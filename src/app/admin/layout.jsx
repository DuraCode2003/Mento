export const metadata = { title: { default: 'Admin', template: '%s | Mento Admin' }, robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default function AdminRoot({ children }) {
  return children;
}
