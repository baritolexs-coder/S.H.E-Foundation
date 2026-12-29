# S.H.E Empowered website

## 1. Put it online
1. GitHub: new repository `she-empowered-website` → "uploading an existing file" → drag in everything inside this folder → Commit.
2. Vercel: Add New → Project → import it → Deploy. Copy the web address Vercel gives you.

## 2. Database
1. Supabase: create a NEW project for the foundation (separate from your personal HQ).
2. SQL Editor → paste all of `supabase/schema.sql` → Run.

## 3. Connect the two
Vercel → your project → Settings → Environment Variables:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | your Vercel address, no slash at the end |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API (project URL) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | the publishable key |
| `SUPABASE_SECRET_KEY` | the secret key. Paste it only here, never in code or chat |

Then Deployments → Redeploy.

## 4. Sign-in settings (Supabase → Authentication)
- URL Configuration: Site URL = your Vercel address. Redirect URLs: add `https://YOUR-ADDRESS/account` and `https://YOUR-ADDRESS/team`.
- Sign In / Providers: turn OFF "Allow new users to sign up". Invitations still work.

## 5. Email (needed before real volunteers apply)
Without your own sender, Supabase only emails people in your Supabase team.
To start with Gmail: use an official S.H.E Gmail, turn on 2-Step Verification, create an "App password" in the Google account.
Then Supabase → Authentication → Emails → SMTP Settings → enable custom SMTP:
host `smtp.gmail.com`, port `465`, username = the Gmail address, password = the app password, sender name `S.H.E Empowered`.
Gmail has daily sending limits; move to a domain email (for example through Resend) when you buy your domain.
Under Emails → Templates you can rewrite the "Invite user" message.

## 6. Make yourself founder
1. Supabase → Authentication → Users → Add user → your email and a password, tick Auto Confirm.
2. Open `supabase/make-founder.sql`, change the email, run it in the SQL Editor.
3. Go to `https://YOUR-ADDRESS/team` and sign in. Add executives under **Team**; each gets an email to set a password.

## Who sees what
| Role | Sees |
|---|---|
| Founder | everything, team management, activity log |
| Executive | every record, all tasks, activity log |
| Project manager | proposals and partnerships, own tasks |
| Volunteer coordinator | volunteer applications, own tasks |
| Communications | messages and subscribers, own tasks |
| Finance | donation pledges, own tasks |

Volunteers sign in at `/account` and see only the status of their own applications.

## 7. Test before you share
Apply as a volunteer with a second email, open the invite, set a password, then change the status from the team dashboard.

## Edit content
- Contact details, social links, announcement: `lib/site.ts`
- Programmes, projects, stats, journal, opportunities, news, reports: `lib/content.ts`
- Photos: see `public/photos/HOW-TO-ADD-PHOTOS.txt`

## Not built yet
Card payments (Paystack/Flutterwave), publishing news/journal from the dashboard, events and grants records, file uploads, analytics, Google Sheets sync.
The member portal is linked, not changed; check that it actually saves registrations before promoting it.

## Before launch
- [ ] Add email, WhatsApp, socials
- [ ] Add story, leadership names and photos
- [ ] Have someone qualified review Privacy, Terms and Safeguarding; name a safeguarding lead
- [ ] Re-confirm the helpline numbers on the Get help page by checking the agency's own site
- [ ] Send a test of every form
- [ ] Check on a phone and a laptop

## Structure
`app/` pages and the form endpoint · `components/` homepage pieces, forms, accounts, dashboard · `lib/` editable content and form rules · `public/` logo and photos · `supabase/` database

## Changing pictures
Sign in at `/team` → **Pictures** (founder or communications). Press **Change** under any picture and choose one from your phone.
This needs the latest `supabase/schema.sql` to have been run (it creates the `site-photos` storage).

## Gifts and events
In `/team`: **Gifts** (founder, finance, communications) and **Events** (founder, communications, projects). Add, edit, hide or delete.
The website section stays hidden until something is added. People who press "Join this outreach" appear under **Records → Outreach sign-ups**.
Database set up with an older copy? Run the whole of `supabase/schema.sql` again.

## Contact details and socials
`/team` → **Contacts** (founder, communications). Database set up before this was added? Run `supabase/add-contacts.sql` once.
