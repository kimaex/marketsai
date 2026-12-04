export type AccountType = "buyer" | "supplier";

const SUPPLIER_PATHS = ["/supplier", "/supplier-products", "/supplier-orders", "/supplier-business"];

/** Where an account may go: null means stay, otherwise the path to send them to. */
export function workspaceRedirect(kind: AccountType | null, pathname: string): string | null {
  if (!kind) return pathname === "/welcome" ? null : "/welcome";
  const home = kind === "supplier" ? "/supplier" : "/dashboard";
  if (pathname === "/welcome") return home;
  const isSupplierPage = SUPPLIER_PATHS.includes(pathname);
  if (kind === "supplier" && !isSupplierPage) return home;
  if (kind === "buyer" && isSupplierPage) return home;
  return null;
}
