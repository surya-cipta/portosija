// src/pages/api/invite.ts
import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const POST: APIRoute = async ({ request }) => {
  try {
    const { email, nama } = await request.json();

    if (!email || !nama) {
      return new Response(JSON.stringify({ error: "Email dan nama wajib diisi" }), { status: 400 });
    }

    // Koneksi ke Supabase menggunakan Service Role Key (Hanya untuk server)
    const supabaseAdmin = createClient(
      import.meta.env.PUBLIC_SUPABASE_URL,
      import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    // Ambil alamat IP/Domain yang sedang aktif digunakan saat ini
    // (Misal: http://192.168.18.190:4321)
    const origin = new URL(request.url).origin;

    // 1. Buat user di sistem Auth Supabase & kirim email undangan
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { nama: nama }, // Mengirim nama ke sistem Auth
      redirectTo: `${origin}/login` // Memaksa link email mengarah ke IP/Domain aktif
    });

    if (authError) {
      return new Response(JSON.stringify({ error: authError.message }), { status: 400 });
    }

    // *Trigger 'on_auth_user_created' di database kita akan otomatis membuat baris di tabel profiles*

    return new Response(JSON.stringify({ success: true, user: authData.user }), { status: 200 });

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};