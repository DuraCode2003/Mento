// Campaign landing pages, served at /start/<slug>. They are kept out of search results.
// Share them with UTM tags, for example:
// /start/referencing-skills?utm_source=instagram&utm_medium=paid_social&utm_campaign=referencing_skills
export const campaigns = {
  'referencing-skills': {
    eyebrow: 'Referencing guidance',
    title: 'Learn referencing once, and use it in every unit.',
    intro: 'One-to-one online teaching in APA, Harvard, Chicago or IEEE from Sri Lankan tutors, for Sri Lankan students in Australia.',
    points: [
      'Understand the logic behind citations and reference lists',
      'Practise with examples until you can do it on your own',
      'Explanations in Sinhala or English, subject to tutor availability',
    ],
  },
  'subject-tutoring': {
    eyebrow: 'Subject tutoring',
    title: 'When a concept does not click, talk it through.',
    intro: 'Live one-to-one tutoring for Sri Lankan students at Australian universities, at a pace that suits you.',
    points: [
      'Concepts explained by a person who can answer your questions',
      'Explanations in Sinhala or English, subject to tutor availability',
      'Session times agreed around your timetable in Australia',
    ],
  },
};
