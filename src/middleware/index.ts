import { defineMiddleware } from "astro:middleware";
import { createSupabaseServerClient } from "../lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  const supabase = createSupabaseServerClient(context);
  
  const { data: { session } } = await supabase.auth.getSession();
  context.locals.session = session;

  // 1. Proteksi halaman Dashboard (Harus Login)
  if (context.url.pathname.startsWith("/dashboard") && !session) {
    return context.redirect("/login");
  }

  // 2. Proteksi halaman Admin (Harus Login + Role Admin)
  if (context.url.pathname.startsWith("/admin")) {
    if (!session) {
      return context.redirect("/login");
    }
    
    // Cek role user di database
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .single();

    if (profile?.role !== "admin") {
      // Jika bukan admin, tendang kembali ke dashboard siswa
      return context.redirect("/dashboard");
    }
  }

  return next();
});