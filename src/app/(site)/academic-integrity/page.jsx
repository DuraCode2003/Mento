import Link from 'next/link';
import PolicyPage from '@/components/policy-page';
import { CtaBand } from '@/components/sections';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ title: 'Academic Integrity Policy', description: 'How Mento keeps tutoring on the right side of university rules and Australian law: what we teach, what we decline, and what we ask of students.', path: '/academic-integrity' });

export default function IntegrityPage() {
  return (
    <>
      <PolicyPage title="Academic Integrity Policy" path="/academic-integrity" intro="We teach students. Students do their own assessed work. This page explains what that means in practice.">
        <h2>What our tutors do</h2>
        <ul><li>Teach subject concepts, research methods and academic skills.</li><li>Explain how to read assessment instructions and marking rubrics.</li><li>Use examples and practice exercises to build understanding.</li><li>Discuss general strengths and areas to improve, so students can revise their own work.</li></ul>
        <h2>What we decline</h2>
        <ul><li>Writing or completing any part of an assessment.</li><li>Rewriting or editing assessed work for a student.</li><li>Supplying model answers to a live assessment task.</li><li>Helping during an exam, test or quiz, or sitting one for a student.</li><li>Helping anyone avoid plagiarism or AI-use checks.</li><li>Promising a grade or result.</li></ul>
        <p>We decline these requests whatever the deadline or price. We will offer teaching instead, or suggest another place to find help.</p>
        <h2>What we ask of students</h2>
        <ul><li>Write and submit only your own work.</li><li>Check your unit’s rules on outside help, and on sharing assessment materials, before you discuss a task with a tutor.</li><li>Acknowledge help where your university asks you to.</li><li>Keep assessment files and login details to yourself.</li></ul>
        <h2>Use the support you already have</h2>
        <p>Australian universities offer learning advisers, library help and study workshops, often at no extra cost. They know your university’s rules, and we encourage you to use them. If you are struggling to meet a deadline, ask about an extension or special consideration early.</p>
        <h2>The law</h2>
        <p>It is against Australian law to provide or advertise academic cheating services to higher education students, including from overseas. Read <a href="https://www.teqsa.gov.au/students/understanding-academic-integrity/identifying-avoiding-and-reporting-illegal-cheating-services">the student guidance from TEQSA</a>, Australia’s higher education regulator.</p>
        <h2>Raise a concern</h2>
        <p>If something a tutor says or does seems wrong, please <Link href="/contact">tell us</Link>. We want to know.</p>
      </PolicyPage>
      <CtaBand />
    </>
  );
}
