# Portofolio Angkatan 85 — SIJA

Website portofolio angkatan (Astro 7 + Tailwind CSS 4 + Supabase Auth).
Live: https://portosija.vercel.app

## 🚀 Project Structure

```text
/
├── public/                  # aset statis (favicon, dll)
├── src/
│   ├── data/students.ts     # data seed siswa
│   ├── layouts/BaseLayout.astro
│   ├── lib/supabase.ts      # Supabase server client
│   ├── middleware/index.ts  # proteksi /dashboard & /admin
│   ├── pages/
│   │   ├── index.astro
│   │   ├── direktori.astro
│   │   ├── login.astro
│   │   ├── 404.astro
│   │   ├── admin/           # index, invite
│   │   ├── api/invite.ts    # endpoint undang user
│   │   ├── dashboard/       # index, profil, proyek, sertifikat, skills
│   │   └── profil/[slug].astro
│   └── styles/global.css
├── astro.config.mjs
├── vercel.json
└── package.json
```

Setiap file `.astro` di `src/pages/` otomatis menjadi route baru.
`src/pages/profil/[slug].astro` adalah dynamic route (SSR).

## 🧞 Commands

| Command            | Action                                      |
| :----------------- | :------------------------------------------ |
| `npm install`      | Install dependency                          |
| `npm run dev`      | Dev server di `localhost:4321`              |
| `npm run build`    | Build production ke `./dist/`               |
| `npm run preview`  | Preview hasil build                          |
| `npm run astro ...`| Jalankan CLI Astro                          |

## ☁️ Deploy ke Vercel

Project ini memakai `output: 'server'` (SSR + Supabase cookie auth), jadi **wajib**
memakai adapter `@astrojs/vercel`.

`astro.config.mjs` memilih adapter otomatis:

- `VERCEL=1` (di-set otomatis oleh Vercel saat build) → `@astrojs/vercel`
- selain itu (lokal) → `@astrojs/node` untuk `astro dev` / `astro preview`

Checklist di dashboard Vercel:

1. **Framework Preset**: `Astro` (juga dipaksa lewat `vercel.json`)
2. **Root Directory**: root repo (kosong / `./`), bukan `src`
3. **Output Directory**: **kosongkan** (jangan `dist`, `public`, atau `out`).
   Build Output API membaca `.vercel/output` yang dibuat adapter.
4. **Environment Variables** (Production + Preview):
   `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
5. **Node.js Version**: minimal 22.23.4 (lihat `engines` di `package.json`)
6. Setelah menambah halaman/route baru: **Deployments → ⋯ → Redeploy** dan
   hilangkan centang *Use existing Build Cache*.

