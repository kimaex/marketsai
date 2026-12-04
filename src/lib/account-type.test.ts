import { describe, expect, it } from "vitest";
import { workspaceRedirect } from "./account-type";

describe("workspaceRedirect", () => {
  it("keeps suppliers out of buyer pages", () => {
    expect(workspaceRedirect("supplier", "/dashboard")).toBe("/supplier");
    expect(workspaceRedirect("supplier", "/agent")).toBe("/supplier");
    expect(workspaceRedirect("supplier", "/supplier-business")).toBeNull();
  });
  it("keeps buyers out of supplier pages", () => {
    expect(workspaceRedirect("buyer", "/supplier")).toBe("/dashboard");
    expect(workspaceRedirect("buyer", "/supplier-products")).toBe("/dashboard");
    expect(workspaceRedirect("buyer", "/marketplace")).toBeNull();
  });
  it("asks accounts without a type to choose first", () => {
    expect(workspaceRedirect(null, "/dashboard")).toBe("/welcome");
    expect(workspaceRedirect(null, "/welcome")).toBeNull();
  });
});
