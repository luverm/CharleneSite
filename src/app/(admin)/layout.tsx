import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminNav } from "@/components/admin/admin-nav";
import { LiveNotifications } from "@/components/admin/live-notifications";
import { Toaster } from "@/components/ui/sonner";
import { countUnreadAdminNotifications } from "@/lib/db/notifications";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /login is the only (admin) route reachable without a session — render it
  // bare so the user doesn't see an empty admin shell.
  if (!user) {
    return <>{children}</>;
  }

  const unreadCount = await countUnreadAdminNotifications();

  return (
    <div className="flex min-h-screen flex-col">
      <AdminNav email={user.email ?? null} unreadCount={unreadCount} />

      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col">
        <main className="flex-1">{children}</main>
        <Toaster richColors position="top-right" />
        <LiveNotifications />
      </div>
    </div>
  );
}
