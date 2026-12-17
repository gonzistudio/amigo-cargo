import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AppHeader from "@/components/AppHeader";
import AdminNav from "@/components/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/login");

  return (
    <div className="ac-admin">
      <AppHeader />
      <div className="ac-admin-workspace"><aside className="ac-admin-sidebar"><p className="ac-admin-caption">ESPACIO DE TRABAJO</p><AdminNav /><p className="ac-admin-caption ac-admin-note">Amigo Cargo · Vista de prueba</p></aside><main className="app-shell ac-admin-content"><div className="ac-admin-heading"><p className="app-eyebrow"><span /> Gestión comercial</p><h1 className="app-title">Panel administrativo</h1><p>Administra los servicios y las solicitudes desde un solo lugar.</p></div>{children}</main></div>
    </div>
  );
}
