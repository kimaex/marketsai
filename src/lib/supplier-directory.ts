import type { Database } from "@/integrations/supabase/types";

type Supplier = Database["public"]["Tables"]["suppliers"]["Row"];
type DirectoryEntry = Pick<Supplier, keyof Database["public"]["Functions"]["supplier_directory"]["Returns"][number]>;

export function mergeSupplierDirectory(directory: DirectoryEntry[], owned: Supplier[]): Supplier[] {
  const entries = directory.map((supplier): Supplier => ({
    id: supplier.id,
    owner_id: supplier.owner_id,
    business_name: supplier.business_name,
    description: supplier.description,
    country: supplier.country,
    state: supplier.state,
    city: supplier.city,
    payout_wallet: supplier.payout_wallet,
    verification_status: supplier.verification_status,
    created_at: supplier.created_at,
    updated_at: supplier.updated_at,
    phone: null,
    email: null,
    address: null,
    cac_number: null,
    verification_note: null,
    verified_at: null,
  }));
  const byId = new Map(entries.map(supplier => [supplier.id, supplier]));
  for (const supplier of owned) byId.set(supplier.id, supplier);
  return [...byId.values()];
}