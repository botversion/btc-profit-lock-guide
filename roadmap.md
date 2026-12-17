# Roadmap

- [x] Add three package prices with localized pricing pages and homepage display

- [x] Make public download buttons deliver the current admin-uploaded file in one click

- [x] Redesign: new fonts, cleaner look, each section on its own page
- [x] Live-looking dashboard panel with real-time changing data
- [x] Signal score scale 3–8
- [x] Lowest tradable score = 4
- [x] Admin dashboard: sign-in, upload the bot file, view users and download visitors
- [x] Add the shared bot documentation preview
- [x] French and German pages with /fr and /de links
- [x] Build localized plan-comparison and demo checkout flow
- [ ] Connect the payment gateway, verified post-payment contact form, and download entitlements (awaits payment service setup)
- [x] Replace packages with $1000 monthly / $5000 yearly, pricing first, no public download buttons
- [x] Connect EA Rank submissions to the live weekly leaderboard and public username pages; rank key configured and verified
- [x] Diagnose the EA server error: the public Vercel deployment is missing `RANK_SUBMISSION_SECRET` and public backend configuration
- [ ] Configure Vercel with `RANK_SUBMISSION_SECRET` and the existing backend environment variables, redeploy, and use the same rank key in the EA's `x-rank-key` header (requires user configuration)

- [x] Simplify checkout: crypto selection, unavailable regional methods, no pre-payment details; remove activation-key notice and verify all locales
