# Momoa Investments — Full Setup Guide

## Step 1: Run the SQL in Supabase

Go to: https://supabase.com/dashboard/project/zidlircfvkfqoxqdjfml/sql/new

Paste and run the entire contents of `supabase-schema.sql`

## Step 2: Create Storage Bucket

Go to: https://supabase.com/dashboard/project/zidlircfvkfqoxqdjfml/storage/buckets

Click **New bucket**:
- Name: `kyc-documents`
- Public bucket: ✅ YES (so images display in admin panel)
- Click Save

## Step 3: Get your Supabase Anon Key

Go to: https://supabase.com/dashboard/project/zidlircfvkfqoxqdjfml/settings/api

Copy the **anon public** key (starts with `eyJ...`)

Replace in `lib/supabase.ts`:
```
const supabaseAnonKey = 'PASTE_YOUR_ANON_KEY_HERE'
```

## Step 4: Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Click Deploy — no env vars needed (keys are in the code)

## Step 5: Make yourself Admin

After deploying, go to your site, sign up with YOUR email.

Then back in Supabase SQL Editor, run:
```sql
UPDATE public.profiles SET is_admin = TRUE WHERE email = 'YOUR_EMAIL_HERE';
```

Then log in → you'll be redirected to /admin automatically.

## Admin Panel

- URL: yourdomain.com/admin
- PIN: 6334
- Must be logged in as admin user

## Pages

| Page | URL |
|------|-----|
| Homepage | / |
| Sign Up | /signup |
| Login | /login |
| Dashboard | /dashboard |
| KYC | /kyc |
| Admin | /admin |

## Telegram Notifications

You'll receive messages for:
- 🆕 New user registration
- 💰 Purchase requests  
- 🪪 KYC submissions
- ✅ KYC decisions you make

Bot: 8254167768:AAEhFAsBZVPhPY3ZOvsHH4rnh8gPVMiuy5w
Chat ID: 8395890588
