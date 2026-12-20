import { BookOpen, Brain, ClipboardList, FlaskConical, ListChecks, PenLine, Presentation, Quote } from 'lucide-react';
import { contact } from '@/config/site';

function enquiryChannels() {
  const parts = ['our enquiry form'];
  if (contact.whatsapp) parts.push('WhatsApp');
  if (contact.email) parts.push('email');
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} or ${parts[1]}`;
  return `${parts[0]}, ${parts[1]}, or ${parts[2]}`;
}

// `home: true` services appear in the homepage grid, as in the approved Stitch design.
export const services = [
  {
    slug: 'subject-tutoring', title: 'Subject Tutoring', icon: BookOpen, home: true,
    summary: 'One-to-one concept walkthroughs tailored to your Australian university units, helping you master foundational and advanced topics.',
    detail: 'Work through the ideas in your unit with someone who can slow down, re-explain and check that it has made sense before moving on.',
    learn: ['The core concepts behind your weekly topics', 'How to work through practice problems on your own', 'Subject vocabulary, explained in Sinhala or English'],
  },
  {
    slug: 'assessment-requirements', title: 'Understanding Assessment Requirements', icon: ClipboardList, home: false,
    summary: 'Learn how Australian assessment instructions and marking rubrics work, so you know what a task is asking you to demonstrate.',
    detail: 'Australian rubrics can be unfamiliar. We teach you how to read task words, criteria and grade descriptors so that you can plan your own response.',
    learn: ['What words such as analyse, evaluate and justify ask for', 'How criteria and grade descriptors relate to each other', 'Good questions to take to your lecturer or tutor'],
  },
  {
    slug: 'research-methodology', title: 'Research Methodology Teaching', icon: FlaskConical, home: true,
    summary: 'Structured instruction on formulating research questions, reviewing academic literature, and designing sound study frameworks.',
    detail: 'Understand why researchers choose one approach over another, using teaching examples that build your own judgement.',
    learn: ['Qualitative, quantitative and mixed approaches', 'How to search and read academic literature', 'Sampling, validity and research ethics basics'],
  },
  {
    slug: 'academic-writing', title: 'Academic Writing Skills Development', icon: PenLine, home: true,
    summary: 'Learn how to structure arguments clearly, maintain scholarly tone, and express your own ideas with confidence and precision.',
    detail: 'We teach the craft of academic writing through examples and practice exercises. The words in your assessments are always your own.',
    learn: ['Paragraph structure and signposting', 'Building an argument from evidence', 'Checking and improving your own drafts'],
  },
  {
    slug: 'referencing', title: 'Referencing Guidance', icon: Quote, home: true,
    summary: 'Practical training in APA, Harvard, Chicago, and IEEE citation conventions so you credit sources accurately in your own work.',
    detail: 'Learn the logic behind a referencing style once, and you can apply it to any source you use.',
    learn: ['When to quote, paraphrase or summarise', 'In-text citations and reference list entries', 'How to use a reference manager'],
  },
  {
    slug: 'critical-thinking', title: 'Critical Thinking Development', icon: Brain, home: true,
    summary: 'Build analytical evaluation skills to critique evidence, compare perspectives, and meet Australian university rubric standards.',
    detail: 'Move from describing what an author said to explaining how convincing it is, and why that matters.',
    learn: ['Questioning evidence and assumptions', 'Comparing sources that disagree', 'Turning description into analysis'],
  },
  {
    slug: 'exam-preparation', title: 'Exam Preparation', icon: ListChecks, home: true,
    summary: 'Focused revision strategies, past-concept review, and structured practice to help you approach university exams calmly.',
    detail: 'Plan your revision and practise with a tutor before the exam period. We do not give help during a live or take-home exam.',
    learn: ['Building a realistic revision plan', 'Active recall and spaced practice', 'Managing time in different exam formats'],
  },
  {
    slug: 'presentation-study-skills', title: 'Presentation and Study Skills', icon: Presentation, home: false,
    summary: 'Practise presenting with confidence, and build study routines that fit around work and life in Australia.',
    detail: 'Rehearse speaking in a supportive setting, and develop planning habits that hold up through a busy semester.',
    learn: ['Structuring and delivering a presentation', 'Answering questions with confidence', 'Weekly planning around competing deadlines'],
  },
];

export const steps = [
  { title: 'Contact Our Team', text: `Send a short enquiry through ${enquiryChannels()} with your subject area and study goals.`, more: 'You do not need to prepare anything. Please do not send assessment files, passwords or university login details.' },
  { title: 'Personal Consultation', text: 'We talk with you about your learning needs, your preferred language, and your schedule.', more: 'This is a conversation with a person on our team. It helps us understand what you find difficult and what you want to be able to do on your own.' },
  { title: 'Tutor and Service Recommendation', text: 'Our team recommends a suitable tutor and the type of tutoring that fits your goals.', more: 'A person makes every recommendation. If we do not have the right tutor for your subject or language, we will tell you.' },
  { title: 'Quotation and Arrangements', text: 'You receive a clear quotation in Australian dollars, with the agreed scope and session times.', more: 'Nothing begins until you are happy with the scope, price and arrangements. These are agreed with you directly, not through this website.' },
  { title: 'Begin Tutoring Sessions', text: 'Start one-to-one online sessions designed to build genuine understanding and confidence.', more: 'Sessions are live and interactive. You ask questions, practise and take your own notes, and your tutor adjusts the pace to you.' },
];
