# RestNest
Accommodation discovery platform built with Express, EJS, MongoDB, Passport, Cloudinary, Geoapify and Mapbox.

## Upgrade existing local project
1. Commit or back up your working project. Extract this archive into a separate folder or copy its files into your upgrade branch. Keep your existing `.env` (never commit it). Remove the old temporary `testgeo.js` if copying over the old folder.
2. Use Node 22+ (or your existing Node 26) and run `npm ci`.
3. Copy `.env.example` only if you do not already have `.env`; fill in your own keys. Local MongoDB defaults to restnest. Do not run `init/index.js` on an existing database: it deletes listings and reviews.
4. Run `node init/backfillCategories.js` once. It only fills missing categories, matching original sample titles and assigning Other to unmatched listings. It can be rerun. Categories are editorial assignments, not verified amenities.
5. Run `npm test`, then `npm start`. Open http://localhost:8080/listings.

## What changed
Search by title/location/country, category filtering, price/rating sorting, rating summaries, persistent illustrative 18% tax display and light/dark preference, lavender styling, compact navigation, category fields in create/edit, non-destructive category migration, geocoding fallback rejection. Existing CRUD, auth, reviews, Cloudinary and map logic retained. Tax is a demonstration estimate, not a legally accurate tax calculation. Geocoding is locality-level and confidence checks cannot guarantee accuracy.

## Local acceptance checklist (required before deployment)
- Open home, login, signup, create/edit, listing detail, invalid URL; test light/dark and mobile widths.
- Search literal punctuation, combine category/search/sort, clear filters, no results, tax toggle persistence.
- Create a listing with image/category; edit price/category then location; confirm MongoDB coordinates and map; delete test listing and check Cloudinary cleanup.
- Sign in/out, check owner-only edits, create/edit/delete review, duplicate and owner review restrictions, average rating and rating sort.
- Verify existing listings and category migration counts; check map attribution and popup.
- Run `npm audit --omit=dev` and inspect findings before deployment.

## Deployment next steps
Set MONGODB_URI to Atlas, SESSION_SECRET to a long random secret, NODE_ENV=production and provider keys. Start command `npm start`; platform supplies PORT. Production secure cookies assume HTTPS behind one trusted proxy. Existing express-session MemoryStore is retained and must be replaced with persistent session storage before public production deployment. Verify provider free quotas and billing controls. No paid services were added.

## Verification in this environment
Six Node unit tests passed and all JavaScript files passed syntax checks. Dependency installation was blocked by unavailable npm registry/cache, so Express/EJS rendering, browser layouts, database and external API integration could not be executed here. Run the checklist locally before deployment.

## Final UI revision
Extract into a separate folder, copy your existing `.env`, run `npm ci`, `npm test`, then `npm start`. No new dependencies or database migration are needed if the previous category and geometry backfills completed. Do not run the destructive seed script. Profile → My listings is authenticated and queries only the signed-in owner's records. Clicking a selected category clears that category while preserving search/sort. Sorting applies automatically. Success messages dismiss after five seconds unless hovered/focused; errors remain visible. Native form selects and browser delete confirmations are retained for accessibility and reliability.

Map troubleshooting: verify `MAPBOX_TOKEN` is a public `pk.` token, browser access restrictions permit localhost, and listing geometry contains two valid coordinates. The map now reports missing token/library or load failure instead of silently failing. Existing map provider/CDN and free-tier limits remain unchanged. No live Mapbox or browser test was possible in the build environment.

Before deployment, verify profile ownership with two users, category deselection, sort, tax/theme persistence, create/edit image previews, delete confirmation, login/signup in both themes, and maps on existing/new listings. Persistent production session storage and dependency security audit remain deployment tasks.
