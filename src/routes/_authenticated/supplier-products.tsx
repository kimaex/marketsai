import { createFileRoute } from "@tanstack/react-router";
import { accountData, pageHead } from "@/lib/app-data";
import { SupplierPortal } from "@/components/app/SupplierPortal";
export const Route = createFileRoute("/_authenticated/supplier-products")({
  loader: ({ context }) => context.queryClient.ensureQueryData(accountData),
  head: () => pageHead("Supplier inventory", "Manage MarketMate product listings, prices and available stock."),
  component: () => <SupplierPortal view="products" />,
});