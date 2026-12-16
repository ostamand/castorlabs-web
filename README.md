# Castor Backup Website (`backup.castorlabs.app`)

Product website, documentation, and OAuth legal pages for **Castor** (the encrypted developer backup archiver), deployed on Cloudflare Workers Static Assets.

## Routes

- `/` — Product overview & interactive demos
- `/instructions` — Setup & CLI guide
- `/faq` — Frequently asked questions
- `/omarchy` — Omarchy Linux status bar plugin
- `/privacy` — Privacy Policy (Google Drive `drive.file`, GCS, Dropbox App Folder OAuth)
- `/terms` — Terms of Service (MIT License)
- `/install.sh` & `/restore.sh` — Direct install & standalone restore scripts

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run typecheck
npm run build
```

## Cloudflare Deployment

Deployed via Cloudflare Workers Static Assets (`wrangler.jsonc`) with custom domain **`backup.castorlabs.app`**:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
