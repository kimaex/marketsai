import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Package, Store, Truck, ArrowRight } from "lucide-react";
import { accountData } from "@/lib/app-data";
import { ngn } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { PageHeader } from "./AppShell";
import { Verification } from "./Marketplace";
import { Orders } from "./Orders";
import { SupplierPayout } from "./SupplierPayout";

export function SupplierDashboard() {
  const { data: account } = useSuspenseQuery(accountData);
  const business = account.suppliers.find(s => s.owner_id === account.user.id);
  const products = account.products.filter(p => p.supplier_id === business?.id);
  const orders = account.orders.filter(o => o.supplier_id === business?.id);
  const paid = orders.filter(o => o.payment_status === "paid");
  return <>
    <PageHeader title="Supplier dashboard" subtitle={business?.business_name ?? "Your supply business"} actions={<Button asChild><Link to="/supplier-products"><Store />Manage products</Link></Button>} />
    <div className="space-y-8 px-4 lg:px-8">
      {!business ? <section className="border-y py-6">
        <h2 className="text-xl font-semibold">Register your supplier business</h2>
        <Button asChild variant="outline" className="mt-4"><Link to="/supplier-business">Business details<ArrowRight /></Link></Button>
      </section> : <div className="flex items-center gap-3 border-b pb-4"><Verification status={business.verification_status} /><span className="text-sm text-muted-foreground">{business.city}, {business.state}</span></div>}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Active products", value: products.length, icon: Store },
          { label: "Incoming orders", value: orders.filter(o => o.status === "paid").length, icon: Package },
          { label: "Deliveries in progress", value: orders.filter(o => ["confirmed", "shipped"].includes(o.status)).length, icon: Truck },
          { label: "Paid sales", value: ngn(paid.reduce((sum, o) => sum + Number(o.total_ngn), 0)), icon: Store },
        ].map(item => <div key={item.label} className="rounded-lg border bg-card p-4"><item.icon className="mb-3 size-5 text-primary" /><p className="text-xs text-muted-foreground">{item.label}</p><p className="mt-2 break-words text-xl font-semibold">{item.value}</p></div>)}
      </section>
      {business && <SupplierPayout supplierId={business.id} address={business.payout_wallet} />}
      <section><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Supplier orders</h2><Button asChild variant="ghost" size="sm"><Link to="/supplier-orders">View all<ArrowRight /></Link></Button></div><Orders supplier /></section>
    </div>
  </>;
}