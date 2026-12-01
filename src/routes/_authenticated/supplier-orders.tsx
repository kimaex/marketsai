import { createFileRoute } from "@tanstack/react-router";
import { accountData, pageHead } from "@/lib/app-data";
import { SupplierPortal } from "@/components/app/SupplierPortal";
export const Route = createFileRoute("/_authenticated/supplier-orders")({
  loader: ({ context }) => context.queryClient.ensureQueryData(accountData),
  head: () => pageHead("Supplier orders", "Confirm incoming MarketMate orders and update delivery status."),
  component: () => <SupplierPortal view="orders" />,
});