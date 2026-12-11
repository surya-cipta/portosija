// src/pages/api/invite.ts
import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const POST: APIRoute = async ({ request }) => {
  try {
    const { email, nama } = await request.json();

    if (!email || !nama) {
      return new Response(JSON.stringify({ error: "Email dan nama wajib diisi" }), { status: 400 });
    }

    const supabaseAdmin = createClient(
      import.meta.env.PUBLIC_SUPABASE_URL,
      import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    // Tentukan URL publik secara eksplisit.
    // Di lokal, gunakan 'http://localhost:4321'.
    // Di production, gunakan URL Vercel/domain resmimu.
    const siteUrl = import.meta.env.PUBLIC_SITE_URL || 'http://localhost:4321';
    const redirectUrl = `${siteUrl}/login`;

    // 1. Buat user di sistem Auth Supabase & kirim email undangan
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { nama: nama },
      redirectTo: redirectUrl // <-- Menggunakan URL yang sudah dipastikan
    });

    if (authError) {
      return new Response(JSON.stringify({ error: authError.message }), { status: 400 });
    }

    return new Response(JSON.stringify({ success: true, user: authData.user }), { status: 200 });

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};