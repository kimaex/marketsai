import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingCart, Truck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/app/Logo";
import type { AccountType } from "@/lib/account-type";

export const Route = createFileRoute("/_authenticated/welcome")({
  head: () => ({ meta: [{ title: "Choose your account — MarketMate AI" }, { name: "robots", content: "noindex" }] }),
  component: Welcome,
});

function Welcome() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function choose(kind: AccountType) {
    if (!window.confirm(`Use this account as a ${kind}? You can't change this later.`)) return;
    setBusy(true);
    const { error } = await supabase.rpc("choose_account_type", { _kind: kind });
    if (error) { setBusy(false); toast.error("Could not save your choice. Please try again."); return; }
    await router.invalidate();
    router.navigate({ to: kind === "supplier" ? "/supplier" : "/dashboard", replace: true });
  }
  const options = [
    { kind: "buyer" as const, icon: ShoppingCart, title: "I'm a buyer", text: "Find suppliers, compare prices and pay on Celo with your AI agent." },
    { kind: "supplier" as const, icon: Truck, title: "I'm a supplier", text: "List products, receive orders and get paid to your Celo address." },
  ];
  return <div className="flex min-h-screen items-center justify-center bg-hero px-4 py-10">
    <div className="w-full max-w-lg">
      <Logo />
      <h1 className="mt-8 text-2xl font-bold">How will you use MarketMate?</h1>
      <p className="mt-1 text-sm text-muted-foreground">Each account is either a buyer or a supplier. This choice is permanent.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {options.map(o => <button key={o.kind} type="button" disabled={busy} onClick={() => choose(o.kind)} className="rounded-lg border bg-card p-5 text-left transition-colors hover:border-primary disabled:opacity-60">
          <o.icon className="mb-3 size-6 text-primary" />
          <span className="block font-semibold">{o.title}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{o.text}</span>
        </button>)}
      </div>
    </div>
  </div>;
}
