import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { payoutAddressSchema } from "./supplier-payment";

export const saveSupplierBusiness = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    supplierId: z.string().uuid().nullable(),
    business_name: z.string().trim().min(1).max(200),
    state: z.string().trim().min(1).max(100),
    city: z.string().trim().min(1).max(100),
    cac_number: z.string().trim().max(100).nullable(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    const { supplierId, ...fields } = data;
    const query = supplierId
      ? context.supabase.from("suppliers").update(fields).eq("id", supplierId).eq("owner_id", context.userId)
      : context.supabase.from("suppliers").insert({ ...fields, owner_id: context.userId });
    const { data: saved, error } = await query.select("id").single();
    if (error || !saved) throw new Error("Could not save your supplier business");
    return { id: saved.id };
  });

export const saveSupplierPayout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    supplierId: z.string().uuid(),
    address: payoutAddressSchema,
  }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: saved, error } = await context.supabase.from("suppliers")
      .update({ payout_wallet: data.address }).eq("id", data.supplierId)
      .eq("owner_id", context.userId).select("id,payout_wallet").single();
    if (error || !saved) throw new Error("Could not save your Celo receiving address");
    return { address: saved.payout_wallet };
  });