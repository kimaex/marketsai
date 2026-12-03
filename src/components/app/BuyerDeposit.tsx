import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDownToLine, Copy, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { getWalletOverview } from "@/lib/wallet.functions";
import { addressUrl } from "@/lib/celo";
import { usd } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function BuyerDeposit() {
  const walletFn = useServerFn(getWalletOverview);
  const { data: w, isLoading } = useQuery({ queryKey: ["wallet"], queryFn: () => walletFn() });
  return <section className="rounded-lg border bg-card p-5">
    <h2 className="flex items-center gap-2 text-xl font-semibold"><ArrowDownToLine className="size-5 shrink-0 text-primary" />Deposit on Celo mainnet</h2>
    {isLoading ? <p className="mt-3 text-sm text-muted-foreground">Loading deposit address…</p>
    : w?.address ? <>
      <p className="mt-3 text-sm text-muted-foreground">Send USDC, USDT or USDm on the <strong className="text-foreground">Celo</strong> network only, plus a little CELO for fees.</p>
      <p className="mt-3 break-all rounded-md border bg-background p-3 font-mono text-sm">{w.address}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" onClick={async () => { await navigator.clipboard.writeText(w.address ?? ""); toast.success("Deposit address copied"); }}><Copy />Copy address</Button>
        <Button asChild variant="ghost"><a href={addressUrl(w.address)} target="_blank" rel="noreferrer"><ExternalLink />Check on Celoscan</a></Button>
      </div>
      {w.balances && <div className="mt-4 flex flex-wrap gap-5">{w.balances.tokens.map(t => <div key={t.symbol}><span className="text-xs text-muted-foreground">{t.symbol}</span><div className="text-lg font-semibold">{usd(t.balance)}</div></div>)}<div><span className="text-xs text-muted-foreground">CELO (fees)</span><div className="text-lg font-semibold">{w.balances.celo.toFixed(4)}</div></div></div>}
      {w.balanceError && <p className="mt-3 text-sm text-warning">{w.balanceError}</p>}
      <p className="mt-3 text-xs text-muted-foreground">Exchange withdrawals must choose the Celo network. Tokens sent on another network may be lost.</p>
    </> : <p className="mt-3 text-sm text-warning">Deposits open once the dedicated agent wallet is set up. Don’t send funds yet.</p>}
  </section>;
}