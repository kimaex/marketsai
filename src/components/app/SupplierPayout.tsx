import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { Wallet, Save, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { saveSupplierPayout } from "@/lib/supplier.functions";
import { payoutAddressSchema } from "@/lib/supplier-payment";
import { addressUrl } from "@/lib/celo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SupplierPayout({ supplierId, address }: { supplierId: string; address: string | null }) {
  const save = useServerFn(saveSupplierPayout);
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const valid = payoutAddressSchema.safeParse(address).success;
  return <section className="max-w-2xl border-y py-6">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 text-xl font-semibold"><Wallet className="size-5 text-primary" />Receive buyer payments</h2>
      <span className={valid ? "text-sm text-primary" : "text-sm text-muted-foreground"}>{valid ? "Address saved" : "Address required"}</span>
    </div>
    <p className="mb-4 text-sm text-muted-foreground">Celo mainnet · USDC, USDT or USDm. Payments go to this address after buyer authorization.</p>
    <div className="mb-4 rounded-md border bg-background p-4 text-sm">
      <p className="font-semibold">Withdraw straight to an exchange</p>
      <p className="mt-1 text-muted-foreground">In your exchange, open Deposit, choose USDC (or USDT) and select the <strong className="text-foreground">Celo</strong> network. Paste that deposit address below. Future buyer payments land directly in your exchange account. MarketMate never holds your money.</p>
      <p className="mt-2 text-xs text-warning">Only use it if your exchange lists the Celo network for that token, and asks for no memo or tag; otherwise use your own Celo wallet.</p>
    </div>
    <form onSubmit={async event => {
      event.preventDefault();
      const result = payoutAddressSchema.safeParse(new FormData(event.currentTarget).get("address"));
      if (!result.success) { setError("Enter a valid, non-zero Celo receiving address"); return; }
      if (!window.confirm(`Save ${result.data} as your receiving address on Celo mainnet? Check carefully: blockchain payments cannot be reversed.`)) return;
      setError(null);
      setBusy(true);
      try {
        await save({ data: { supplierId, address: result.data } });
        await qc.invalidateQueries({ queryKey: ["account"] });
        toast.success("Celo receiving address saved");
      } catch { setError("Could not save your receiving address. Please try again."); }
      finally { setBusy(false); }
    }} className="space-y-3">
      <label className="block text-sm">Celo receiving address
        <Input key={address ?? "empty"} name="address" defaultValue={address ?? ""} placeholder="0x…" required autoComplete="off" spellCheck={false} aria-invalid={!!error} aria-describedby="payout-note" className="mt-2 font-mono" />
      </label>
      <p id="payout-note" className="text-xs text-muted-foreground">Use a wallet you control that supports Celo mainnet. Never enter a private key or recovery phrase.</p>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={busy}><Save />{busy ? "Saving…" : "Save receiving address"}</Button>
        {valid && address && <Button asChild variant="ghost" size="sm"><a href={addressUrl(address)} target="_blank" rel="noreferrer"><ExternalLink />View on Celoscan</a></Button>}
      </div>
    </form>
  </section>;
}