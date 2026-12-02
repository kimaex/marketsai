import { describe, expect, it } from "vitest";
import { matchesApprovedRecipient, payoutAddressSchema } from "./supplier-payment";

const address = "0x4f066c92262499527ff153f322b8ff40e312670d";
describe("supplier payment recipients", () => {
  it("accepts and normalizes a supplier Celo address", () => {
    expect(payoutAddressSchema.parse(` ${address} `).toLowerCase()).toBe(address);
  });
  it("rejects malformed and zero receiving addresses", () => {
    for (const value of ["", "0x123", "0x0000000000000000000000000000000000000000"]) {
      expect(payoutAddressSchema.safeParse(value).success).toBe(false);
    }
  });
  it("blocks payment when the supplier address differs from buyer approval", () => {
    expect(matchesApprovedRecipient("0x1111111111111111111111111111111111111111", address)).toBe(false);
    expect(matchesApprovedRecipient(null, address)).toBe(false);
    expect(matchesApprovedRecipient(address, address)).toBe(true);
  });
});