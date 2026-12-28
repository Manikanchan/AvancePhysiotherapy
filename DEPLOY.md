# Deploy Avance to Vercel (free)

## 1. Push code (optional but recommended)

```bash
# If using GitHub:
# create empty repo, then:
git remote add origin https://github.com/YOUR_USER/avance.git
git push -u origin main
```

Or import the local folder in the Vercel dashboard.

## 2. Create Vercel project

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import the `avance` repo (or drag-and-drop the project)
3. Framework: **Next.js** (auto-detected)
4. Do **not** skip environment variables

## 3. Add environment variables

In Vercel → Project → **Settings → Environment Variables**, add for Production + Preview:

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | from Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | secret key |
| `RESEND_API_KEY` | from Resend |
| `RESEND_FROM_EMAIL` | `Avance Physiotherapy <onboarding@resend.dev>` |
| `NEXT_PUBLIC_CLINIC_EMAIL` | `avancephysiotherapy@gmail.com` |
| `NEXT_PUBLIC_CLINIC_WHATSAPP` | `919971337916` |
| `NEXT_PUBLIC_CLINIC_PHONE_DISPLAY` | `+91 99713 37916` |
| `NEXT_PUBLIC_CLINIC_ADDRESS` | `Devarachikannahalli` |
| `NEXT_PUBLIC_CLINIC_CITY` | `Bengaluru - 560076` |
| `CRON_SECRET` | any long random string |

Then **Redeploy**.

## 4. Supabase Auth redirect URLs

Supabase → **Authentication → URL Configuration**:

- **Site URL:** `https://YOUR_APP.vercel.app`
- **Redirect URLs:** `https://YOUR_APP.vercel.app/**` and `http://localhost:3000/**`

## 5. Smoke test

- Open the Vercel URL
- `/book` → create appointment → check Supabase `appointments`
- `/login` → sign up / sign in
- `/staff` → confirm a booking

## CLI alternative

```bash
source ~/.zshrc
npx vercel login
npx vercel
npx vercel env pull   # optional
npx vercel --prod
```
