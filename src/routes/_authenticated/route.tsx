import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app/AppShell";
import { workspaceRedirect, type AccountType } from "@/lib/account-type";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      throw redirect({ to: "/auth", search: { redirect: location.href } });
    }
    const { data: row } = await supabase.from("account_types").select("kind").eq("user_id", data.user.id).maybeSingle();
    const accountType = (row?.kind ?? null) as AccountType | null;
    const to = workspaceRedirect(accountType, location.pathname);
    if (to) throw redirect({ to, replace: true });
    return { user: data.user, accountType };
  },
  component: AppShell,
});
