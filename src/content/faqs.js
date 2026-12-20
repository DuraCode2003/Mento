// Answers are plain text so the same wording can be used in FAQ structured data.
export const faqGroups = [
  {
    title: 'Services',
    items: [
      { home: true, q: 'What academic services does Mento provide?', a: 'Mento offers one-to-one subject tutoring, help with understanding assessment requirements, research methodology teaching, academic writing skills development, referencing guidance, critical thinking development, exam preparation, and presentation and study skills. All services focus on teaching and independent learning.' },
      { q: 'Who does Mento support?', a: 'We focus on Sri Lankan students at Australian universities and higher education institutions. Tell us your course and subject, and we will let you know whether we have a suitable tutor.' },
    ],
  },
  {
    title: 'Online tutoring and scheduling',
    items: [
      { home: true, q: 'Are all tutoring sessions conducted online?', a: 'Yes. Our tutors are based in Sri Lanka, and sessions are delivered live online to students across Australia.' },
      { q: 'How are session times arranged?', a: 'We agree on session times with you personally, in your Australian time zone. Evening in Australia is afternoon in Sri Lanka, so after-class sessions are often practical. Availability depends on your tutor.' },
    ],
  },
  {
    title: 'Tutor languages',
    items: [
      { home: true, q: 'Can tutors explain concepts in Sinhala as well as English?', a: 'Yes. Explanations are available in Sinhala or English, subject to tutor availability for your specific discipline. We confirm language availability during your personal consultation.' },
      { q: 'Can I ask for another language?', a: 'You can ask. We will tell you honestly whether a qualified tutor is available in that language for your subject.' },
    ],
  },
  {
    title: 'Consultations and pricing',
    items: [
      { home: true, q: 'How do personal consultations and pricing work?', a: 'After you contact our team, we hold a personal consultation to understand your learning goals. We offer an introductory one-to-one tutoring session at AUD 55, with duration and inclusions confirmed by our team, and quote ongoing arrangements based on your requirements.' },
      { q: 'Can I pay or book on this website?', a: 'No. This website is for learning about Mento and getting in touch. Quotations, session times and payment arrangements are agreed with our team directly.' },
    ],
  },
  {
    title: 'Academic integrity',
    items: [
      { q: 'Will a Mento tutor write or complete my assignment?', a: 'No. Providing that service is illegal in Australia, and it would not help you learn. Our tutors teach concepts and skills, and you write and submit all of your own assessed work.' },
      { q: 'Can a tutor talk with me about an assessment task?', a: 'A tutor can teach you how to interpret instructions and rubrics, and explain the concepts behind a topic. Universities have their own rules about outside help and sharing assessment materials, so check your unit guide or ask your lecturer first.' },
      { q: 'Does Mento guarantee better grades?', a: 'No. Results depend on many things, including your own study. We focus on helping you understand your subject and build skills you can keep using.' },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
export const homeFaqs = [
  ...faqGroups[0].items.filter((f) => f.home),
  ...faqGroups.slice(1).flatMap((g) => g.items).filter((f) => f.home),
  faqGroups[4].items[0],
];
