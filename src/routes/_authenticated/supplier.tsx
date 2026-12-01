import { createFileRoute } from "@tanstack/react-router";
import { accountData, pageHead } from "@/lib/app-data";
import { SupplierDashboard } from "@/components/app/SupplierDashboard";
export const Route = createFileRoute("/_authenticated/supplier")({
  loader: ({ context }) => context.queryClient.ensureQueryData(accountData),
  head: () => pageHead("Supplier dashboard", "Your supplier sales, inventory and incoming purchase orders."),
  component: SupplierDashboard,
});
