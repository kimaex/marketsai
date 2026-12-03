# MarketMate AI roadmap


- [x] Buyer Celo deposit panel on dashboard and supplier exchange-withdrawal guidance (direct payouts to a Celo exchange deposit address); phone check passed
- [x] Fix only selected supplier contact and raw price-history access findings; separate test accounts verified owner access, blocked buyer reads/edits, safe directory and market reports; quick rescan confirms both absent, 20 tests passed

- [x] Supplier Celo receiving-address setup and buyer recipient confirmation; test-supplier saving/reload and buyer approval verified, invalid addresses and unauthorized payments blocked, 18 tests passed; real transfers still require funded agent-wallet setup

- [x] Separate buyer and supplier dashboards with distinct navigation and supplier overview; signed-in mobile switching verified

- [x] Navy/green design system, desktop app shell and phone navigation
- [x] Sign-in screens, profiles and authenticated account access
- [x] Database for catalog, policies, orders, events, ledger, chat and identity
- [x] Supplier registration, product listing, inventory editing and order-action screens
- [x] Spending controls and atomic daily reservations; uncertain outcomes block retries
- [x] Purchase proposal and order dashboard with payment/delivery states and explorer links
- [x] Streaming procurement chat, one conversation saved per account; live search/tool loop verified
- [x] Listing comparisons, evidence-based savings and live currency quotes
- [x] Account dashboard and wallet setup screen
- [x] Spending/ranking tests: 15 targeted tests passed
- [x] Assign wallet owner to the registered account selected by the user
- [ ] Connect supplied Celo address and enable real market x402 payments — requires wallet signing credentials, USDC funding, facilitator credentials and independent report recipient; supplied address has no CELO or USDC at the latest mainnet check
- [ ] Real Celo payment and supplier delivery demonstration — waiting for dedicated wallet key, funding and a participating real supplier; no payment has been made
- [ ] x402 settlement demonstration — waiting for facilitator credentials and independent report recipient; unconfirmed settlement keeps spend reserved
- [ ] ERC-8004 registration/reputation — waiting for funded wallet and genuine onchain registration/reviews
- [ ] Executed local-currency conversion — quote-only until a funded wallet and explicit approved conversion are available
- [ ] Social sign-in end-to-end — providers enabled; requires external account/provider sign-in verification
