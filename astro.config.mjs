// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

/**
 * PENTING:
 * - Di Vercel, `output: 'server'` WAJIB memakai adapter @astrojs/vercel.
 *   Adapter @astrojs/node menghasilkan `dist/server/entry.mjs` (server Node biasa)
 *   yang TIDAK bisa dijalankan Vercel, sehingga deploy gagal / yang tampil
 *   halaman lama (default "Astro").
 * - @astrojs/node tetap dipakai untuk `astro dev` & `astro preview` di lokal.
 *   Vercel otomatis men-set env VERCEL=1 saat build.
 */
const isVercel = process.env.VERCEL === '1' || Boolean(process.env.VERCEL);

export default defineConfig({
  output: 'server',
  adapter: isVercel ? vercel() : node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()]
  }
});