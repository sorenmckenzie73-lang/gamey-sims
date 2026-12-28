# The Gamey Sims server
Google sign-in, automatic pass enforcement, visitor numbers and the leaderboard. The leaderboard makes its own tables the first time it’s used. Switched on in December 2026. If `api` in `catalog.json` is emptied, the site runs without it.

## Switch it on (once)
1. **Cloudflare** (free plan): the owner makes an account. Then, in this folder: `npx wrangler login`, `npx wrangler d1 create gamey-sims` (put the id it prints in `wrangler.toml`), `npx wrangler d1 execute gamey-sims --remote --file schema.sql`.
2. **Google sign-in**: in Google Cloud Console, make a project, fill in the consent screen (External, published, only the basic email scope), and create an OAuth client ID of type "Web application". Authorised JavaScript origin: the site's address without the path. Put the client ID in `wrangler.toml` and in `catalog.json` as `google_client_id`.
3. Private setting, typed by the owner: `npx wrangler secret put OWNER` (the Google address allowed to see visitor numbers).
4. `npx wrangler deploy`. Put the address it prints in `catalog.json` as `api` (no slash at the end). Run `node tools/build.mjs` and publish.
5. Test with a real purchase before telling anyone.

## Move to a real domain
1. Buy the domain. In GitHub: Settings, Pages, Custom domain. GitHub forwards the old address by itself.
2. Run `node tools/address.mjs thenewaddress.com`, look it over, and publish. It changes every page and writes CNAME.
3. `server/wrangler.toml`: add the new address to `SITES`, deploy. Add it as a JavaScript origin on the Google client.
Members sign in again and keep their pass. Scores saved in a browser belong to the old address and don't move.

## Move to another host
Everything here is plain files: any static host can serve the site. `npx wrangler d1 export gamey-sims --remote --output backup.sql` saves all accounts.
