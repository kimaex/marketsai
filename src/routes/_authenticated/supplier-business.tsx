import { createFileRoute } from "@tanstack/react-router";
import { accountData, pageHead } from "@/lib/app-data";
import { SupplierPortal } from "@/components/app/SupplierPortal";
export const Route = createFileRoute("/_authenticated/supplier-business")({
  loader: ({ context }) => context.queryClient.ensureQueryData(accountData),
  head: () => pageHead("Supplier business", "Register your supplier business and manage payout details."),
  component: () => <SupplierPortal view="business" />,
});