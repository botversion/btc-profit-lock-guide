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

## Project rules
- Package totals and durations live in `src/lib/site.ts`; public pages link to pricing/checkout instead of a download button (buyers get an activation key after payment); homepage and localized pricing routes share one pricing component so prices cannot drift between pages. Until a payment gateway is connected, the localized checkout is explicitly a demo and ends in a support-email order request without taking payment or granting download entitlement.
- Public bot downloads return the current uploaded bytes as a same-origin attachment, not a storage redirect; this avoids preview access gates and preserves the uploaded filename.
- Each site section is its own route (`/features`, `/download`, `/install`, `/ranking`, `/faq`) rendering section components from `src/components/landing/` inside the shared header/footer in `__root.tsx`, so each page has its own URL and metadata; the nav list (`PAGES`) and bot settings (name, download path, ranking base address, support email, signal score scale) live in `src/lib/site.ts` so they change in one place.
- The hero dashboard is a client-side simulation (`src/lib/live-feed.ts`, pure and tested) seeded from a public BTC-USD quote; it starts ticking only after mount to avoid hydration mismatches.
- Public French and German pages use explicit `/fr` and `/de` routes with shared section components; locale-aware links preserve the section and translations render during SSR so navigation and indexed content use the same language.
- Embed the shared manual using its Google Drive preview URL, with an original-document link; no connector credentials are needed for a public document viewer.
- Weekly rankings use public reads and a server-verified EA submission key; never accept unauthenticated stat writes, and keep public leaderboard data separate from account or activation data.
