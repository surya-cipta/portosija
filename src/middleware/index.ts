// src/middleware/index.ts
import { defineMiddleware } from "astro:middleware";
import { createSupabaseServerClient } from "../lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  const supabase = createSupabaseServerClient(context);
  
  // Gunakan getUser() untuk verifikasi yang lebih aman
  const { data: { user } } = await supabase.auth.getUser();
  
  // Simpan user (bukan session) ke locals agar bisa diakses di halaman
  context.locals.user = user; 

  // Proteksi route dashboard
  if (context.url.pathname.startsWith("/dashboard") && !user) {
    return context.redirect("/login");
  }

  // Proteksi route admin (pastikan juga menggunakan getUser)
  if (context.url.pathname.startsWith("/admin")) {
    if (!user) {
      return context.redirect("/login");
    }
    
    // Cek role dari tabel profiles
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      return context.redirect("/dashboard");
    }
  }

  return next();
});