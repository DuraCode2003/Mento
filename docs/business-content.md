# Business details still needed

Nothing below was invented. The website shows a placeholder, hides the item, or uses neutral wording until you supply it.

| Needed | Where it goes | Until then |
|---|---|---|
| WhatsApp number, email, social links | Environment variables | Hidden on the live site |
| Session duration and inclusions for AUD 55 | `src/config/site.js` | "Confirmed during your consultation" |
| Tutor profiles | `src/content/tutors.js` | Hidden from the public pages, and `/tutors` is kept out of Google |
| Registered business name and number | Privacy Policy and Terms | `[brackets]` |
| Database region, retention period, privacy response time | Privacy Policy | `[brackets]` |
| GST position, cancellation, refund and dispute terms | Terms | `[brackets]` |
| Domain name | `NEXT_PUBLIC_SITE_URL` | localhost |

## Adding a tutor

Collect written consent to publish, and see the original qualification documents. Put the photo in `public/images/tutors/`, then add an entry in `src/content/tutors.js`:

```js
{
  name: '',
  photo: '/images/tutors/file-name.webp',
  subjects: '',
  qualifications: '', // only what you have checked
  experience: '',
  languages: '',
  bio: '',
}
```

The public tutor cards stay hidden until at least one real tutor is listed. The site then states that your team has checked each tutor's qualifications, so that must be true for everyone.

## About the images

- The photos came from the Stitch export and look AI-generated. They do not show your tutors or students. Replace them with real photos when you can.
- The hero photo showed Monash University's name on a mug and a book. That could suggest an affiliation, so it was removed from the website copy. The original in `design/stitch/` is unchanged. Do not use the original in advertising.
- The logos are small PNG files from Stitch. Ask your designer for SVG versions for print and large displays.
