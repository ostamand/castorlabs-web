# Castor Labs Web (`castorlabs.app`)

Official multi-product web hub and product sites for **Castor Labs**, deployed on Cloudflare Pages.

## Domains & Routing

A single Cloudflare Pages deployment serves both the studio hub and product subdomains via hostname routing:

| Hostname | Role | Key Routes |
|---|---|---|
| `castorlabs.app` | Castor Labs studio hub | `/`, `/privacy`, `/terms`, `/backup/*` (local/preview access) |
| `backup.castorlabs.app` | **Castor** — Cold-storage backup CLI | `/`, `/instructions`, `/faq`, `/omarchy`, `/privacy`, `/terms`, `/install.sh`, `/restore.sh` |

## Local Development

```bash
npm install
npm run dev
```

- Studio hub: `http://localhost:5173/`
- Castor Backup product site: `http://localhost:5173/backup` (or `http://localhost:5173/?site=backup`)

## Build & Verify

```bash
npm run typecheck
npm run build
npm run preview
```

## Cloudflare Pages Setup

1. Connect the GitHub repo `ostamand/castorlabs-web` in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Attach both Custom Domains under **Custom domains**:
   - `castorlabs.app`
   - `backup.castorlabs.app`
4. Verify `castorlabs.app` once in **Google Search Console** (DNS TXT record), then configure Google & Dropbox OAuth apps to point to:
   - Homepage: `https://backup.castorlabs.app`
   - Privacy Policy: `https://backup.castorlabs.app/privacy`
   - Terms of Service: `https://backup.castorlabs.app/terms`
