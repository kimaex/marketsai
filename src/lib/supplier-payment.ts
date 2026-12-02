import { getAddress, isAddress, zeroAddress } from "viem";
import { z } from "zod";

export const payoutAddressSchema = z.string().trim().refine(
  value => isAddress(value) && value.toLowerCase() !== zeroAddress,
  "Enter a valid, non-zero Celo receiving address",
).transform(value => getAddress(value));

export function matchesApprovedRecipient(current: string | null, approved: string): boolean {
  const address = payoutAddressSchema.safeParse(current);
  const expected = payoutAddressSchema.safeParse(approved);
  return address.success && expected.success && address.data === expected.data;
}