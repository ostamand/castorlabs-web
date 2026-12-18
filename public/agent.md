# Castor Backup - AI Agent Setup Guide

This guide instructs coding agents (Claude Code, Codex, Cursor, Antigravity, Gemini CLI, etc.) how to safely install and configure **Castor Backup** (`castor`) on a user's machine.

- Website & Docs: https://backup.castorlabs.app/instructions
- Source Repository: https://github.com/ostamand/castor
- Agent Skills: https://github.com/ostamand/castor/tree/main/skills

---

## Security & Consent Rules (Read First)

Follow these rules strictly throughout setup:

1. **Never ask for, read, or print the Age secret key (`AGE-SECRET-KEY-1...`).**
   - Castor's zero-knowledge model relies on keeping the private Age key strictly out of cloud storage, disk files, and LLM transcripts.
   - **Never** run `castor init` or `castor init --connect` inside an agent shell where key output or user input could enter your context.
   - Always ask the user to run `castor init` (or `castor init --connect`) in their own terminal, and wait until they confirm it is complete.
   - Never read `~/.config/castor/credentials.json` or any private key file.
2. **Ask before mutating the machine or uploading data.**
   - Confirm before installing the binary, adding storage destinations, registering backup targets, running `castor push`, or enabling scheduled backups.
3. **Use non-interactive flags.**
   - Agent shells often lack a TTY. Prefer `--dry-run`, `--yes` (only *after* user confirmation), `--no-tui`, and `--json` instead of launching interactive TUI menus.

---

## Step 0: Inspect the Environment

Check the platform and whether Castor is already installed or configured:

```bash
uname -s -m
command -v castor && castor --version || echo "castor not installed"
test -f "$HOME/.config/castor/config.toml" && echo "config exists" || echo "no config yet"
```

- Supported platforms: **Linux** and **macOS** (`amd64` / `arm64`). Stop and explain if the user is on an unsupported OS.
- If `castor` is already installed and `config.toml` exists, run `castor doctor` and `castor status --no-tui` to see what is already set up, then ask the user what they want to add or change.

---

## Step 1: Install Castor

If `castor` is not installed, ask the user for permission to run the official installer (verifies SHA-256 checksums against GitHub Releases and installs a static Go binary):

```bash
curl -fsSL https://backup.castorlabs.app/install.sh | bash
```

Verify the installation:

```bash
castor --version || "$HOME/.local/bin/castor" --version
```

If `castor` was installed to `~/.local/bin` and `~/.local/bin` is not in `$PATH`, inform the user so they can add `export PATH="$HOME/.local/bin:$PATH"` to their shell profile (`~/.bashrc` or `~/.zshrc`).

---

## Step 2: Initialize the Vault (User's Terminal)

If `~/.config/castor/config.toml` does not exist yet, ask the user whether they want to:

- **Create a new backup vault**, or
- **Connect this machine to an existing Castor backup store** (migrating / restoring on a new machine).

Then pause and ask them to run the matching command **in their own terminal** (not in your shell):

- New vault: `castor init`
- Existing store: `castor init --connect`

Remind them to save the `AGE-SECRET-KEY-1...` copied to their clipboard into a password manager; Castor only saves the public key (`age1...`) in `~/.config/castor/config.toml`.

Once the user replies that `castor init` is finished, verify the vault health:

```bash
castor doctor
```

---

## Step 3: Configure Storage Destinations

Check currently configured destinations:

```bash
castor provider list
```

If the user still needs to add one or more destinations (Castor can stream to multiple destinations simultaneously in one pass), ask which they want and run the corresponding command:

### Local Directory, External SSD, or NAS Mount
Ask for the target path (e.g., `~/Backups/castor`, `/mnt/nas/castor`, `/Volumes/Backup/castor`) and a short name:

```bash
castor provider add local "<path>" --name "<name>" -y
```

### Google Drive (OAuth, isolated to `CastorLodge` via `drive.file` scope)

```bash
castor provider add gdrive --folder CastorLodge --name google-drive
castor auth login
```

Tell the user a browser window will open to approve Google Drive access, and wait for them to complete it.

### Dropbox (OAuth PKCE, isolated to `/Apps/Castor Archiver/`)

```bash
castor provider add dropbox --name my-dropbox
castor auth login dropbox
```

If running over SSH or on a headless machine without a local browser, use:

```bash
castor auth login dropbox --manual
```

### Google Cloud Storage (GCS)
GCS requires a dedicated Service Account JSON key file with `roles/storage.objectAdmin` on the bucket (Castor never silently uses ADC). If the user has not created the bucket and key yet, direct them to https://backup.castorlabs.app/instructions?doc=gcs or help them run `gcloud` if available. Once the key is at `~/.config/castor/gcs-key.json` (`chmod 600`), run:

```bash
castor provider add gcs --bucket "<bucket-name>" --credentials ~/.config/castor/gcs-key.json --location "<region>" --name gcs-coldline
```

### Verify Connectivity
After adding destinations, always verify reachability and write permissions:

```bash
castor provider test
```

---

## Step 4: Discover and Register Backup Targets

Castor is strictly explicit: it only backs up folders the user approves. Ask which directories or project roots they want to protect (for example `~/Work`, `~/Projects`, or `~/Documents`).

- **Scanning a parent folder of Git repositories** - always preview first with `--dry-run`:

  ```bash
  castor add "<parent-dir>" -r --git-only --dry-run
  ```

  Show the discovered repositories to the user and ask for confirmation (Castor automatically skips build junk like `node_modules`, `.venv`, `target/`, and `dist/`). Once confirmed, register them:

  ```bash
  castor add "<parent-dir>" -r --git-only --yes
  ```

- **Adding a specific repository or folder** (documents, notes, config):

  ```bash
  castor add "<path>" --yes
  # Optional for non-Git folders: --type documents | media | generic
  ```

Review registered targets and drift:

```bash
castor status --no-tui
```

---

## Step 5: Preview, First Backup & Optional Schedule

1. **Dry-run the backup** so the user sees what will be streamed:

   ```bash
   castor push -n --no-tui
   ```

2. **Ask the user before running the first live backup:**

   ```bash
   castor push --no-tui
   ```

3. **Optional — Automated daily backups (Linux systemd):**
   If the user is on Linux with systemd, offer to enable the native 3 AM user timer (zero idle background daemon):

   ```bash
   castor schedule enable
   castor schedule status
   ```

4. **Final check:**
   Run `castor doctor` and summarize the configured namespace, active destinations, registered target count, and whether scheduled backups are enabled.

---

## Ongoing Reference & Agent Skills

Useful non-interactive commands for later maintenance:

- Check drift (machine-readable): `castor status --no-tui --json`
- Run backup: `castor push --no-tui`
- List remote archives: `castor ls`
- Upgrade binary (with SHA-256 verification): `castor upgrade`
- Clean up removed target archives (preview first): `castor prune --dry-run`
- Standalone CLI-free emergency restorer: `https://backup.castorlabs.app/restore.sh`

For deep day-to-day CLI operations and `config.toml` customization, Castor also ships official agent skills:
- `castor-cli`: https://raw.githubusercontent.com/ostamand/castor/main/skills/castor-cli/SKILL.md
- `castor-customizer`: https://raw.githubusercontent.com/ostamand/castor/main/skills/castor-customizer/SKILL.md
