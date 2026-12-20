# Setup and deployment

## 1. Create the database

1. Create a project at supabase.com. Choose a region and note it, because the Privacy Policy must name it.
2. Open **SQL Editor**, paste all of `supabase/migrations/20261220000000_mento_leads.sql`, and run it once.
3. Open **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**. Non-staff accounts cannot see anything even if this is on, but there is no reason to allow them.
4. In the same area, set a minimum password length of at least 12.

## 2. Create the first administrator

1. Go to **Authentication > Users > Add user**. Enter the person's email and a strong, unique password, and tick the option to confirm the email automatically.
2. Open `supabase/setup/add-admin.sql`, change the two marked values, and run it in the SQL Editor. Do not commit your changes to that file.
3. Sign in at `/admin`.

Repeat for each member of staff. Do not share one account, because notes and status changes are recorded by person. To remove someone's access, use the `active = false` statement at the end of the file. It takes effect on their next click.

There is no "forgot password" page. An owner sets a new password for the user in Supabase.

## 2a. Multi-factor authentication for staff

The website currently signs staff in with email and password, then checks that the account is an active row in `admin_users`. Two-step sign-in is not built into `/admin` yet. Before the team grows, or before launch if you want the extra protection now, add MFA as follows.

Requirements:

1. In the live Supabase project, enable **Authentication > Multi-Factor**. Prefer TOTP authenticator apps.
2. Enrol every staff account. Do not leave a password-only owner account.
3. After `signInWithPassword`, the app must read `supabase.auth.mfa.getAuthenticatorAssuranceLevel()`. If `nextLevel` is `aal2` and `currentLevel` is `aal1`, send the person to a challenge page instead of `/admin`.
4. The challenge page must verify the TOTP code with `supabase.auth.mfa.challenge` and `supabase.auth.mfa.verify` before any lead data is shown.
5. `requireAdmin`, every admin server action, and `/admin/leads/export` must reject sessions that are still `aal1` when MFA is required.
6. Recovery codes or a documented owner reset path must exist, because there is still no public password-reset page.
7. Test enrolment, challenge, a wrong code, a deactivated staff member, and CSV export after MFA is on.

Until that work is done, keep strong unique passwords, disable public sign-up, and treat `/admin` as password-only.

## 3. Environment variables

`.env.example` explains each one. Supabase's URL, publishable key and secret key are under **Project Settings**. The older `anon` and `service_role` keys also work in the same two places.

The secret key bypasses all access rules. Keep it only in `.env.local` and Vercel. If it leaks, replace it in Supabase at once.

### Email alerts

Staff can get an email when an enquiry arrives. It contains no student details, only the source and a link to the dashboard.

1. Create an account at resend.com, add your domain, and add the DNS records it shows you. Wait until the domain is verified.
2. Create an API key with **Sending access** only.
3. Set `RESEND_API_KEY`, `ALERT_EMAIL_FROM` (an address on that domain, such as `Mento Website <alerts@example.com>`) and `ALERT_EMAIL_TO` (one or more staff addresses, separated by commas). Then redeploy.

If an email fails, the enquiry is still saved, and the reason appears in Vercel's logs. The dashboard says when alerts are not set up. Duplicate enquiries do not send a second alert.

## 4. Deploy to Vercel

1. Put this folder in a private Git repository.
2. In Vercel, choose **Add New > Project** and import it. The default Next.js settings are correct.
3. Add the environment variables. Set `NEXT_PUBLIC_SITE_URL` to the final address, such as `https://example.com`, with no slash at the end. A localhost URL will not be published in the production sitemap, and indexing will stay off.
4. Set `ALLOW_INDEXING=true` for the **Production** environment only, and only when the launch checklist is complete. Indexing also requires the public https site URL.
5. Deploy, add your domain, and redeploy if `NEXT_PUBLIC_SITE_URL` changed.

Vercel's free Hobby plan is for non-commercial use, so check which plan the business needs. Supabase may pause free projects that are not active, which would stop the form from working. Check its current plan limits before launch.

## 5. Google Search Console

1. Add your domain as a property. For HTML tag verification, put only the `content` value in `GOOGLE_SITE_VERIFICATION` and redeploy.
2. After launch, submit `https://your-domain/sitemap.xml`.

## 6. Google Analytics 4

1. Create a GA4 property and a web data stream. Put the `G-...` ID in `NEXT_PUBLIC_GA_ID` and redeploy.
2. Visitors are then asked for permission. Analytics loads only if they agree, so GA4 will undercount visits. They can change or withdraw that choice later with **Analytics settings** in the footer.
3. The form sends a `generate_lead` event without any personal details. Mark it as a key event in GA4.

**Optional: visits inside the dashboard**

1. In Google Cloud, enable the **Google Analytics Data API** and create a service account with a JSON key.
2. In GA4, go to **Admin > Property access management** and add the service account's email as a **Viewer**.
3. Set `GA4_PROPERTY_ID` (numbers only), `GA4_CLIENT_EMAIL` and `GA4_PRIVATE_KEY` (from the JSON file, including the `\n` characters).

Without these, the dashboard says that visits are unavailable.

## Routine tasks

**Delete a person's enquiry** (for a privacy request). This also removes their notes and history, and cannot be undone:

```sql
delete from public.leads where email = 'person@example.com';
```

**Delete old enquiries**, once you have chosen a retention period for the Privacy Policy. Check the period before running it:

```sql
delete from public.leads where created_at < now() - interval '24 months';
```

**Backups:** check what your Supabase plan includes, and export leads to CSV regularly if it has no backups.
