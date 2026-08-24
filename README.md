# THE HOUSE OF FLORA

Boutique showcase website — Next.js + Supabase + Vercel.

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without Supabase keys the public site uses demo catalogue data.

## Supabase

1. Create a project at supabase.com
2. Run SQL in `supabase/migrations/` in order
3. Add your auth user id to `admin_users`
4. Set on Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Created by Amey
