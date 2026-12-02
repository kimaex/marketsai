import { describe, expect, it } from "vitest";
import type { Database } from "@/integrations/supabase/types";
import { mergeSupplierDirectory } from "./supplier-directory";

const supplier: Database["public"]["Tables"]["suppliers"]["Row"] = {
  id: "supplier-a", owner_id: "owner-a", business_name: "Supplier A", description: null,
  country: "NG", state: "Lagos", city: "Ikeja", payout_wallet: null,
  verification_status: "unverified", created_at: "2026-12-02", updated_at: "2026-12-02",
  phone: "private-phone", email: "private-email", address: "private-address", cac_number: "private-registration",
  verification_note: "private-review", verified_at: null,
};

describe("supplier directory privacy", () => {
  it("never copies contact or registration fields into buyer directory entries", () => {
    const [entry] = mergeSupplierDirectory([supplier], []);
    expect(entry?.phone).toBeNull();
    expect(entry?.email).toBeNull();
    expect(entry?.address).toBeNull();
    expect(entry?.cac_number).toBeNull();
    expect(entry?.verification_note).toBeNull();
    expect(entry?.business_name).toBe("Supplier A");
  });
  it("preserves the owner's private business details without duplicate entries", () => {
    const entries = mergeSupplierDirectory([supplier], [supplier]);
    expect(entries).toHaveLength(1);
    expect(entries[0]?.phone).toBe("private-phone");
    expect(entries[0]?.cac_number).toBe("private-registration");
  });
});