# Launch checklist

## Business and legal

- [ ] An Australian lawyer has reviewed the service descriptions, Academic Integrity Policy, Terms, Privacy Policy and advertisements
- [ ] Privacy Policy and Terms have no `[square brackets]` left, and the "Draft for legal review" notice is removed (delete `draft` in `privacy/page.jsx` and `terms/page.jsx`)
- [ ] An accountant has advised on GST and receiving AUD payments
- [ ] Introductory session duration and inclusions are set in `src/config/site.js`
- [ ] Real tutor profiles are added with checked qualifications and written consent
- [ ] You have the right to use both photographs commercially, or have replaced them
- [ ] Every statement on the site is true of your business today, including Sinhala availability and Sri Lanka-based operations

## Technical

- [ ] Migration run on the live Supabase project, and public sign-up is off
- [ ] Each staff member has their own account with a strong password
- [ ] All production environment variables are set in Vercel
- [ ] WhatsApp and email buttons open the right destinations on a phone
- [ ] `NEXT_PUBLIC_SITE_URL` is the public https domain, not localhost
- [ ] `ALLOW_INDEXING=true` in Production, then redeployed. Check that `/robots.txt` says `Allow: /`
- [ ] Staff MFA is enabled in Supabase, or the remaining password-only risk is accepted and recorded

## Test on the live address

- [ ] Send a real enquiry from a phone. It appears in `/admin` with the right details
- [ ] The email alert for that enquiry reaches every staff address, and not the spam folder
- [ ] Open `/start/subject-tutoring?utm_source=instagram&utm_medium=social&utm_campaign=launch_test`, send an enquiry, and check its source and campaign
- [ ] `/admin` in a private window goes to the sign-in page
- [ ] Change a status, add a note, set a follow-up, export the CSV, and sign out
- [ ] Delete the test enquiries (see `setup.md`)
- [ ] Check a page in PageSpeed Insights, and the homepage in Google's Rich Results Test

## Security notes

| Protection | How |
|---|---|
| Admin access | Supabase Auth plus an active row in `admin_users`, checked on every page, action and export |
| Database | Row level security, with minimum column rights. Visitors have no access to any table |
| Status history | Written by the database. Staff cannot edit or delete it |
| Sessions | Cookies that scripts cannot read, ending after 12 hours without activity |
| Form abuse | Server validation, hidden trap field, duplicate check, 8 enquiries per hour per connection. If no trusted client address is available, unidentified traffic shares one limit |
| Sign-in abuse | 10 attempts per 15 minutes per connection, including a shared limit when the client address is unknown, and one message for all failures |
| CSV export | Values that could run as spreadsheet formulas are neutralised. Cross-site browser requests are refused |
| Browser | Content Security Policy, HSTS, no framing |

Known limits: the Content Security Policy allows inline scripts, because the public pages are static. Two-step sign-in is documented in `docs/setup.md` and is not implemented in the admin screens yet.

## Every week after launch

- Open `/admin` daily, even with email alerts on. An email can be delayed or filtered as spam.
- Review Search Console for errors, and `/admin/marketing` for sources.
