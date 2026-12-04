<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep raw supplier records and price history owner-readable; use an authenticated safe-field directory for marketplace browsing and server-generated aggregates for market trends, so private contacts and historical rows stay protected.
- Save supplier payout addresses through owner-scoped authenticated functions and bind manual payment approval to the displayed recipient; this prevents unauthorized edits and unnoticed recipient changes.
- Keep buyer and supplier workspaces on distinct named routes with workspace-specific navigation; workspace switching changes presentation, not permissions.
- Use authenticated TanStack server functions for business mutations and bearer-verified public streaming routes for chat; this preserves session boundaries in the Worker runtime.
- Keep supplier search, landed-cost ranking and spending checks in separate domain modules; pure financial rules have targeted tests.
- Store one ongoing conversation per authenticated account in the database; client streaming is transient and saved responses restore after reload.
- Restrict the dedicated project agent wallet to a server-provisioned wallet-owner role; never let users self-assign ownership.
- Reserve spending before signing, and retain uncertain broadcasts as pending with retries blocked; unknown outcomes must never release spending capacity.
- Each account is permanently a buyer or a supplier (public.account_types, set once via choose_account_type); the _authenticated guard redirects each type to its own workspace and only supplier accounts may create supplier businesses.
