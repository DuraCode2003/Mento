import Link from 'next/link';
import PolicyPage from '@/components/policy-page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ title: 'Terms and Conditions', description: 'The terms that apply when you use the Mento website and ask about academic tutoring and learning support.', path: '/terms' });

export default function TermsPage() {
  return (
    <PolicyPage draft title="Terms and Conditions" path="/terms" intro="These terms cover this website and your enquiry. Tutoring arrangements are confirmed with you in a separate written quotation.">
      <p>This website is run by [registered business name and registration number], based in Sri Lanka. Last updated: [date].</p>
      <h2>Enquiries and quotations</h2>
      <p>Sending an enquiry does not commit you to anything. A tutoring arrangement begins only when you accept a written quotation that sets out the scope, price in Australian dollars, session times, and payment terms.</p>
      <h2>Prices</h2>
      <p>The introductory price on this website is for one introductory tutoring session. We confirm its duration and inclusions before you accept. [Confirm whether prices include GST and any payment fees.]</p>
      <h2>Changes, cancellations and refunds</h2>
      <p>[Cancellation, rescheduling and refund terms to be completed.] Nothing in these terms limits rights you have under the Australian Consumer Law that cannot be excluded.</p>
      <h2>Academic integrity</h2>
      <p>Our <Link href="/academic-integrity">Academic Integrity Policy</Link> forms part of these terms. You remain the author of all your assessed work. We may end an arrangement if we are asked to provide a service that the policy does not allow.</p>
      <h2>Results</h2>
      <p>Tutoring supports your learning. We do not promise particular marks, grades or outcomes.</p>
      <h2>Website content</h2>
      <p>Articles on this website are general education, not advice about a particular assessment. Always follow your own university’s instructions.</p>
      <h2>Governing law and disputes</h2>
      <p>[Governing law and complaint process to be completed after legal review.]</p>
    </PolicyPage>
  );
}
