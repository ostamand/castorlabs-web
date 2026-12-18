import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';
import {
  Copy,
  Check,
  ExternalLink,
  HardDrive,
  Cloud,
  Server,
  Shield,
  Terminal,
  Key,
  Folder,
  Play,
  ArrowLeft,
  BookOpen,
  Layers,
  Clock,
  Laptop,
  ChevronDown,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { AGENT_GUIDE_PATH, AGENT_SETUP_PROMPT } from './agentPrompt';

interface CodeSnippetProps {
  code: string;
  lang?: string;
}

const CodeBlock: React.FC<CodeSnippetProps> = ({ code, lang = 'bash' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="castor-terminal" style={{ margin: '16px 0 20px' }}>
      <div className="castor-terminal-bar">
        <div className="castor-terminal-dots">
          <div className="castor-terminal-dot" />
          <div className="castor-terminal-dot" />
          <div className="castor-terminal-dot" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>{lang}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="castor-copy-btn"
            title="Copy command"
            style={{ color: copied ? 'var(--c-accent)' : 'inherit' }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <div className="castor-terminal-content">
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          const isPrompt = line.trim().startsWith('$');
          const cleanLine = isPrompt ? line.trim().substring(1).trim() : line;

          return (
            <div key={i} className="castor-terminal-line">
              {isPrompt && <span className="castor-terminal-prompt">$</span>}
              <span
                className="castor-terminal-cmd"
                style={{
                  color: isComment ? 'var(--c-text-muted)' : isPrompt ? '#f3f4f6' : 'var(--c-text-secondary)',
                  fontStyle: isComment ? 'italic' : 'normal',
                }}
              >
                {cleanLine}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface ArticleNav {
  id: string;
  title: string;
  group: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const ARTICLES: ArticleNav[] = [
  // Getting Started
  { id: 'quickstart', title: 'Quick Start & Install', group: 'Getting Started', icon: Play },
  { id: 'architecture', title: 'Core Principles', group: 'Getting Started', icon: Layers },
  { id: 'init', title: 'Onboarding & Age Keys', group: 'Getting Started', icon: Key },
  { id: 'connect-existing', title: 'Connect an Existing Store', group: 'Getting Started', icon: RefreshCw },

  // Storage Providers
  { id: 'providers-overview', title: 'Providers Overview', group: 'Storage Providers', icon: Cloud },
  { id: 'local', title: 'Local NAS & Disks', group: 'Storage Providers', icon: HardDrive },
  { id: 'gdrive', title: 'Google Drive (OAuth)', group: 'Storage Providers', icon: Server },
  { id: 'dropbox', title: 'Dropbox (App Folder)', group: 'Storage Providers', icon: Folder },
  { id: 'gcs', title: 'Google Cloud Storage', group: 'Storage Providers', icon: Cloud },

  // Commands & Workflow
  { id: 'targets', title: 'Managing Targets', group: 'Commands & Workflow', icon: BookOpen },
  { id: 'backup', title: 'Streaming Backups', group: 'Commands & Workflow', icon: Terminal },
  { id: 'restore', title: 'Archive Recovery', group: 'Commands & Workflow', icon: ArrowLeft },
  { id: 'audit', title: 'Audit & Health Checks', group: 'Commands & Workflow', icon: Shield },

  // Automation & Ecosystem
  { id: 'schedule', title: 'Systemd Scheduling', group: 'Automation & Ecosystem', icon: Clock },
  { id: 'decrypt-script', title: 'Standalone Restorer', group: 'Automation & Ecosystem', icon: Laptop },
];

export const CastorInstructionsPage: React.FC = () => {
  const p = useBackupPath();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeDocId = searchParams.get('doc') || 'quickstart';
  const [installTab, setInstallTab] = useState<'terminal' | 'agent'>('terminal');
  const [copiedAgentPrompt, setCopiedAgentPrompt] = useState(false);
  const [gcsTab, setGcsTab] = useState<'cli' | 'console'>('cli');
  const [mobileDocsOpen, setMobileDocsOpen] = useState(false);

  const copyAgentPrompt = () => {
    navigator.clipboard.writeText(AGENT_SETUP_PROMPT);
    setCopiedAgentPrompt(true);
    setTimeout(() => setCopiedAgentPrompt(false), 2000);
  };

  const currentIndex = ARTICLES.findIndex((a) => a.id === activeDocId);
  const currentArticle = ARTICLES[currentIndex] || ARTICLES[0];
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle = currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;

  const docJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${currentArticle.title} · Castor Documentation`,
    description: `Setup and reference guide for ${currentArticle.title} in Castor cold-storage archiver.`,
    url: `${BACKUP_ORIGIN}/instructions?doc=${currentArticle.id}`,
    author: {
      '@type': 'Organization',
      name: 'Castor Labs',
      url: BACKUP_ORIGIN,
    },
  }), [currentArticle]);

  usePageSEO({
    title: `${currentArticle.title} · Castor Documentation`,
    description: `Step-by-step documentation and configuration guide for ${currentArticle.title} in Castor. Sovereign, encrypted developer backups.`,
    canonicalUrl: `${BACKUP_ORIGIN}/instructions`,
    jsonLd: docJsonLd,
  });

  const selectArticle = (id: string) => {
    setSearchParams({ doc: id });
    setMobileDocsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeDocId]);

  // Group items
  const groups = Array.from(new Set(ARTICLES.map((a) => a.group)));

  return (
    <div className="castor-docs-layout">
      {/* Left Navigation Sidebar */}
      <aside className="castor-docs-sidebar">
        <div className="castor-docs-mobile-bar">
          <Link
            to={p('/')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--c-text-muted)',
              fontSize: '0.84rem',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={14} />
            <span>Overview</span>
          </Link>
          <button
            type="button"
            className="castor-docs-mobile-toggle"
            onClick={() => setMobileDocsOpen((open) => !open)}
            aria-expanded={mobileDocsOpen}
          >
            <span>Topics: {currentArticle.title}</span>
            <ChevronDown
              size={15}
              style={{
                transform: mobileDocsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 150ms ease',
                flexShrink: 0,
              }}
            />
          </button>
        </div>

        <Link
          to={p('/')}
          className="castor-docs-back-desktop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--c-text-muted)',
            fontSize: '0.84rem',
            marginBottom: '20px',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <div className={`castor-docs-nav-groups ${mobileDocsOpen ? 'is-open' : ''}`}>
          {groups.map((group) => (
            <div key={group} className="castor-docs-group">
              <div className="castor-docs-group-title">{group}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {ARTICLES.filter((a) => a.group === group).map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeDocId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectArticle(item.id)}
                      className={`castor-docs-nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon size={16} />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Documentation Viewer */}
      <main className="castor-docs-main">
        <div className="castor-docs-breadcrumbs">
          <span>Docs</span>
          <span>/</span>
          <span>{currentArticle.group}</span>
          <span>/</span>
          <span className="active">{currentArticle.title}</span>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Quick Start */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'quickstart' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Getting Started</span>
            </div>
            <h1 className="castor-article-title">Quick Start & Installation</h1>
            <p className="castor-article-meta">
              Install Castor, onboard your sovereign Age keypair, and run your first backup in under 2 minutes.
            </p>

            <h2>1. Fast Automated Installation</h2>
            <p>
              Castor compiles down to a single standalone static Go binary with zero external runtime dependencies. Install it directly from your terminal, or paste the prompt into your coding agent for guided setup:
            </p>

            <div className="castor-tabs" role="tablist" aria-label="Installation method" style={{ margin: '12px 0 18px' }}>
              <button
                type="button"
                role="tab"
                aria-selected={installTab === 'terminal'}
                className={`castor-tab-btn ${installTab === 'terminal' ? 'active' : ''}`}
                onClick={() => setInstallTab('terminal')}
              >
                <Terminal size={14} />
                <span>Terminal</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={installTab === 'agent'}
                className={`castor-tab-btn ${installTab === 'agent' ? 'active' : ''}`}
                onClick={() => setInstallTab('agent')}
              >
                <Sparkles size={14} />
                <span>AI Agent</span>
              </button>
            </div>

            {installTab === 'terminal' ? (
              <>
                <CodeBlock code={`curl -fsSL ${BACKUP_ORIGIN}/install.sh | bash`} />
                <p>
                  This installs <code>castor</code> directly to <code>~/.local/bin/castor</code>. Make sure <code>~/.local/bin</code> is in your <code>$PATH</code>.
                </p>
              </>
            ) : (
              <>
                <div className="castor-agent-box castor-agent-box--wide">
                  <p className="castor-agent-prompt-text">{AGENT_SETUP_PROMPT}</p>
                  <button
                    type="button"
                    onClick={copyAgentPrompt}
                    className="castor-agent-copy-btn"
                    title="Copy agent prompt"
                  >
                    {copiedAgentPrompt ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                    <span>{copiedAgentPrompt ? 'Copied' : 'Copy prompt'}</span>
                  </button>
                </div>
                <div className="castor-agent-meta castor-agent-meta--left">
                  <span>Paste into Claude Code, Codex, Cursor, Antigravity, or any coding agent</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={AGENT_GUIDE_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="castor-agent-guide-link"
                  >
                    <span>Read agent.md</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
                <p>
                  The guide instructs your agent to confirm before modifying your machine, hand off <code>castor init</code> to your own terminal so your <code>AGE-SECRET-KEY-1...</code> never enters chat context, and preview targets with <code>--dry-run</code> before adding them.
                </p>
              </>
            )}

            <h2>2. Compile from Source</h2>
            <p>If you prefer installing directly with Go (1.23+):</p>
            <CodeBlock code="go install github.com/ostamand/castor/cmd/castor@latest" />

            <h2>3. Updating Castor</h2>
            <p>
              Upgrade in-place anytime from GitHub Releases with automatic SHA-256 checksum verification:
            </p>
            <CodeBlock code="$ castor upgrade" />

            <h2>4. Three-Step Workflow</h2>
            <div className="castor-step-card">
              <div className="castor-step-card-header">
                <span className="castor-step-badge">1</span>
                <h3 className="castor-step-card-title">Initialize Your Sovereign Vault</h3>
              </div>
              <p>Generates your cryptographic Age public/private keypair and defines your namespace:</p>
              <CodeBlock code="$ castor init" />
            </div>

            <div className="castor-step-card">
              <div className="castor-step-card-header">
                <span className="castor-step-badge">2</span>
                <h3 className="castor-step-card-title">Add Directories to Back Up</h3>
              </div>
              <p>Castor is strictly explicit. It never scans or syncs unapproved folders:</p>
              <CodeBlock code="$ castor add ~/Work/git/my-app&#10;$ castor add ~/Documents/notes" />
            </div>

            <div className="castor-step-card">
              <div className="castor-step-card-header">
                <span className="castor-step-badge">3</span>
                <h3 className="castor-step-card-title">Stream Backups Everywhere at Once</h3>
              </div>
              <p>Compresses, encrypts, and fans out concurrently to all your configured providers:</p>
              <CodeBlock code="$ castor push" />
            </div>
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Core Principles */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'architecture' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Architecture</span>
            </div>
            <h1 className="castor-article-title">Core Architectural Principles</h1>
            <p className="castor-article-meta">
              The foundational design decisions that make Castor safe, predictable, and fast.
            </p>

            <h2>1. Zero-Disk In-Memory Streaming</h2>
            <p>
              Unlike legacy backup utilities, Castor never builds intermediary tarballs on local disk before uploading. Tar serialization, Zstandard compression, Age public-key encryption, and SHA-256 hashing occur strictly in memory in a single pipeline stream:
            </p>
            <div className="castor-install-box" style={{ margin: '20px 0' }}>
              <code>Target Files → tar → zstd (lvl 19) → age.Encrypt → MultiDestinationWriter</code>
            </div>
            <p>
              This guarantees zero SSD write wear, zero temporary disk space exhaustion, and maximum throughput. Uploads also commit atomically and abort cleanly on error or size-ceiling trips so an interrupted push never overwrites your previous good archive.
            </p>

            <h2>2. Explicit Over Implicit</h2>
            <p>
              Castor never assumes permissions, auto-discovers hidden directories, or connects to background services silently. Every target is explicitly approved with <code>castor add</code>, and cloud storage providers require explicit configuration.
            </p>

            <h2>3. Partition by Namespace, Not Machine Hostname</h2>
            <p>
              Backups are organized by logical domain (e.g. <code>workstation</code>, <code>laptop</code>, <code>homelab</code>) rather than volatile machine hostnames. Multiple workstations can safely share the same GCS bucket or Google Drive folder with zero collision.
            </p>

            <h2>4. 100% Git Repository Fidelity</h2>
            <p>
              For Git repositories, Castor preserves the complete committed Git history, all local branch heads, and active stashes (<code>refs/stash</code>) via an internal <code>.castor/repo.bundle</code>, along with all uncommitted working tree edits and untracked files.
            </p>
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Onboarding & Age Keys */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'init' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Configuration</span>
            </div>
            <h1 className="castor-article-title">Vault Onboarding & Age Keys</h1>
            <p className="castor-article-meta">
              Generating your sovereign encryption keys and master configuration.
            </p>

            <h2>The Onboarding Wizard (`castor init`)</h2>
            <p>
              Run <code>castor init</code> to start the interactive setup wizard. Right at the start, you can choose between creating a brand-new vault or connecting to an existing backup store (or jump straight in with <code>castor init --connect</code>):
            </p>
            <CodeBlock code={`$ castor init
$ castor init --connect`} />

            <p>The wizard guides you through:</p>
            <ul>
              <li><strong>Namespace Selection:</strong> Choose a namespace (e.g. <code>workstation</code>, <code>laptop</code>) to isolate your backup archives in the cloud.</li>
              <li><strong>Sovereign Keypair Generation:</strong> Generates an Age X25519 keypair, saves <em>only</em> your public key (<code>age1...</code>) in <code>~/.config/castor/config.toml</code>, and copies your secret key (<code>AGE-SECRET-KEY-1...</code>) to your clipboard so you can store it in your password manager. Castor <strong>never writes your secret key to disk</strong>.</li>
              <li><strong>Initial Provider Registration:</strong> Optionally select and configure your first storage destinations (Local NAS, Google Drive, Dropbox, or GCS).</li>
            </ul>

            <div className="castor-callout">
              <div className="castor-callout-header">
                <Shield size={20} />
                <span>Critical Security Notice</span>
              </div>
              <p className="castor-callout-text">
                Your private Age key (<code>AGE-SECRET-KEY-1...</code>) is the only way to decrypt your archives. Castor never transmits this key to the cloud. Store a backup copy in a secure password manager or physical vault.
              </p>
            </div>

            <h2>Editing & Syncing Configuration Safely</h2>
            <p>
              You can inspect or safely edit your configuration at any time. Castor validates syntax and warns against accidental namespace changes or key modifications. You can also manually push or pull your Age-encrypted vault config snapshot (<code>_castor.config.toml.age</code>) across machines:
            </p>
            <CodeBlock code={`$ castor config
$ castor config edit
$ castor config push
$ castor config pull`} />

            <h2>Target Name Obfuscation (Anonymous Cloud Vaults)</h2>
            <p>
              When encryption is enabled, Castor activates <strong>Target Name Obfuscation</strong> by default. Instead of storing archives under cleartext folder names (e.g. <code>namespace/ai-images/castor.tar.zst.age</code>), Castor stores all archives under an anonymous vault directory with keyed HMAC-SHA256 hashes:
            </p>
            <CodeBlock code="namespace/vault/<hmac-sha256-hash>.tar.zst.age&#10;namespace/vault/<hmac-sha256-hash>.meta.json.age" />
            <p>
              The HMAC is keyed to your Age public key and namespace. Remote cloud hosts only see uniform, anonymous hexadecimal files. The true human-readable target name and Git repository metadata remain securely sealed inside the Age-encrypted metadata sidecar.
            </p>
            <p>
              You can toggle obfuscation globally in <code>config.toml</code> under <code>[security]</code>:
            </p>
            <CodeBlock code="[security]&#10;encrypt = true&#10;obfuscate = true   # default: true when encryption is enabled" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Connect an Existing Store */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'connect-existing' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Getting Started</span>
            </div>
            <h1 className="castor-article-title">Connect a Fresh Machine to an Existing Store</h1>
            <p className="castor-article-meta">
              Move to a new laptop, rebuild after a disk failure, or restore archives on another workstation using only your Age secret key and cloud login.
            </p>

            <h2>How Encrypted Vault Config Sync Works</h2>
            <p>
              Every time you run <code>castor push</code>, Castor automatically encrypts a sanitized snapshot of your <code>config.toml</code> with your Age public key and stores it inside your namespace as <code>&lt;namespace&gt;/_castor.config.toml.age</code>.
            </p>
            <ul>
              <li><strong>Zero-Knowledge by Design:</strong> Your Age secret key is never written to disk and never uploaded. Machine-local credential paths (such as <code>age_private_key_file</code> and GCS <code>credentials_file</code>) are stripped automatically.</li>
              <li><strong>Preserves Anonymous Vault Alignment:</strong> Your <code>obfuscation_salt</code>, target definitions, and exclude rules come along inside the encrypted snapshot so future pushes update the exact same vault hashes without creating duplicates.</li>
              <li><strong>Works With Legacy Stores Too:</strong> If you are connecting to an older store that does not yet have a <code>_castor.config.toml.age</code> snapshot, Castor automatically reads your encrypted <code>.meta.json.age</code> sidecars in memory to reconstruct your target list.</li>
            </ul>

            <h2>Step 1: Run the Connect Wizard</h2>
            <p>
              Install Castor on the new machine and run <code>castor init --connect</code> (or pick <strong>Connect to an existing backup store</strong> in <code>castor init</code>):
            </p>
            <CodeBlock code={`$ curl -fsSL ${BACKUP_ORIGIN}/install.sh | bash
$ castor init --connect`} />

            <p>The guided connect flow handles everything in one pass:</p>
            <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
              <li>Select the storage provider holding your existing backups (Google Drive, Dropbox, GCS, or Local/NAS).</li>
              <li>Paste your existing Age Secret Key (<code>AGE-SECRET-KEY-1...</code>) to auto-decrypt your vault config, or your Public Key (<code>age1...</code>). Castor stores <em>only</em> the derived public key in <code>config.toml</code>.</li>
              <li>Authenticate via browser OAuth if connecting to Google Drive or Dropbox.</li>
              <li>Pick from the namespaces discovered in your store (for example <code>workstation</code> or <code>laptop</code>).</li>
              <li>Castor decrypts <code>_castor.config.toml.age</code> in memory and imports your obfuscation salt, rules, and target definitions while keeping this machine's local provider settings intact.</li>
            </ol>

            <h2>Step 2: Browse, Verify, and Restore</h2>
            <p>Once connected, you can immediately inspect and restore projects by their real human names:</p>
            <CodeBlock
              code={`# List remote archives (pass --decrypt to reveal names for any vault hashes not in local config)
$ castor ls --decrypt

# Open the interactive fuzzy-search picker to restore a project
$ castor pull

# Or restore a specific project directly into a folder
$ castor pull my-app --to ~/Work

# Verify decryptability and SHA-256 integrity across the store in memory
$ castor verify`}
            />

            <h2>Manual Vault Config Sync (`castor config push / pull`)</h2>
            <p>
              If you add or rename targets on one workstation and want to sync those definitions to another machine, use the explicit config sync commands anytime:
            </p>
            <CodeBlock
              code={`# Upload the latest encrypted config snapshot from your primary machine
$ castor config push

# Pull and merge the encrypted vault config onto another machine
$ castor config pull
$ castor config pull -s workstation -k AGE-SECRET-KEY-1...`}
            />

            <div className="castor-callout">
              <div className="castor-callout-header">
                <Shield size={20} />
                <span>Secret Key Safety Guarantee</span>
              </div>
              <p className="castor-callout-text">
                When you paste your <code>AGE-SECRET-KEY-1...</code> during <code>castor init --connect</code> or <code>castor config pull</code>, it is held strictly in RAM for decryption and discarded as soon as the command finishes. Only your public key (<code>age1...</code>) is saved to <code>~/.config/castor/config.toml</code>.
              </p>
            </div>
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Providers Overview */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'providers-overview' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Storage Providers</span>
            </div>
            <h1 className="castor-article-title">Multi-Cloud Storage Providers</h1>
            <p className="castor-article-meta">
              Fan out encrypted archives concurrently across independent cloud providers in a single push.
            </p>

            <h2>Supported Destinations</h2>
            <table className="castor-table" style={{ margin: '24px 0' }}>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Authentication</th>
                  <th>Best Used For</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Local NAS / POSIX</strong></td>
                  <td>Filesystem Permissions</td>
                  <td>High-speed local NVMe, USB drives, NFS, SMB mounts</td>
                </tr>
                <tr>
                  <td><strong>Google Drive</strong></td>
                  <td>OAuth 2.0 PKCE (<code>drive.file</code>)</td>
                  <td>Zero-configuration personal and Workspace storage</td>
                </tr>
                <tr>
                  <td><strong>Dropbox</strong></td>
                  <td>OAuth 2.0 PKCE (App Folder)</td>
                  <td>Zero-setup isolated cloud backups</td>
                </tr>
                <tr>
                  <td><strong>Google Cloud Storage</strong></td>
                  <td>Explicit Service Account JSON</td>
                  <td>Low-cost cold storage (Nearline/Coldline/Archive)</td>
                </tr>
              </tbody>
            </table>

            <h2>Provider Management Commands</h2>
            <p>Manage your destinations directly via the CLI:</p>
            <CodeBlock
              code={`# List all configured storage destinations
$ castor provider list

# Test reachability and write probe
$ castor provider test

# Temporarily pause a provider without removing its archives
$ castor provider disable dropbox

# Re-enable provider
$ castor provider enable dropbox

# Remove a provider
$ castor provider remove local-nas`}
            />

            <h2>Targeted Pushing (`--dest`)</h2>
            <p>
              By default, <code>castor push</code> streams to all active destinations simultaneously. To push exclusively to one provider:
            </p>
            <CodeBlock code="$ castor push -d gcs-coldline&#10;$ castor push -d google-drive" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Local NAS & Disks */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'local' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Storage Providers</span>
            </div>
            <h1 className="castor-article-title">Local Directory, External Disk & NAS</h1>
            <p className="castor-article-meta">
              Back up to any POSIX filesystem: local folders, external SSDs, USB drives, NFS, or Samba network shares.
            </p>

            <h2>1. Adding a Local Directory</h2>
            <p>
              To back up to a local directory or secondary drive:
            </p>
            <CodeBlock code="$ castor provider add local ~/Backups/castor --name local-backup" />

            <h2>2. External NVMe or USB Hard Drive</h2>
            <p>
              Plug in your external drive and locate its mount point (e.g. <code>/run/media/$USER/DriveName</code> on Linux or <code>/Volumes/DriveName</code> on macOS):
            </p>
            <CodeBlock code="$ castor provider add local /run/media/$USER/ExternalSSD/castor --name external-ssd" />

            <h2>3. Network Attached Storage (NAS / NFS / SMB)</h2>
            <p>
              Ensure your NAS is mounted to your local filesystem (for example, via <code>/etc/fstab</code> or your desktop file manager):
            </p>
            <CodeBlock code="$ castor provider add local /mnt/nas/backups/castor --name home-nas" />

            <h2>4. Verifying Write Access</h2>
            <p>
              Test that Castor can write to the directory:
            </p>
            <CodeBlock code="$ castor provider test local-backup" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Google Drive */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'gdrive' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Storage Providers</span>
            </div>
            <h1 className="castor-article-title">Google Drive Setup</h1>
            <p className="castor-article-meta">
              Seamless browser OAuth into a dedicated, isolated CastorLodge folder on your Google Drive.
            </p>

            <h2>Privacy & Security Guarantee</h2>
            <p>
              Castor requests strictly the <strong><code>https://www.googleapis.com/auth/drive.file</code></strong> scope. It has zero access to your photos, personal documents, or existing Drive files. It can only see and manage files that Castor itself uploads inside your <code>CastorLodge</code> folder.
            </p>

            <h2>Step 1: Register the Google Drive Provider</h2>
            <p>Run <code>castor provider add</code>:</p>
            <CodeBlock code="$ castor provider add gdrive --folder CastorLodge --name google-drive" />

            <h2>Step 2: Authenticate via Browser Loopback</h2>
            <p>Run the authentication command:</p>
            <CodeBlock code="$ castor auth login" />
            <p>
              Your default web browser opens to Google's authorization consent screen. Click <strong>Allow</strong>. Castor securely captures the OAuth token via local loopback and persists it to <code>~/.config/castor/credentials.json</code> with strict <code>0600</code> permissions.
            </p>

            <h2>Step 3: Test Connectivity</h2>
            <p>Run a reachability probe:</p>
            <CodeBlock code="$ castor provider test google-drive" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Dropbox */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'dropbox' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Storage Providers</span>
            </div>
            <h1 className="castor-article-title">Dropbox Setup</h1>
            <p className="castor-article-meta">
              Back up directly to Dropbox with PKCE authorization and sandboxed App folder isolation.
            </p>

            <h2>Privacy & Sandboxing</h2>
            <p>
              Castor uses the Dropbox <strong>App Folder</strong> permission model. It is completely isolated to <code>/Apps/Castor Archiver/</code> inside your Dropbox, preventing access to any of your personal files.
            </p>

            <h2>Step 1: Register Dropbox Provider</h2>
            <p>
              By default, Castor stores archives cleanly at the root of the Castor Archiver app folder:
            </p>
            <CodeBlock code="$ castor provider add dropbox --name my-dropbox" />

            <h2>Step 2: Authenticate</h2>
            <p>Authenticate via local browser loopback:</p>
            <CodeBlock code="$ castor auth login dropbox" />

            <h3>Headless / Remote SSH Mode</h3>
            <p>
              If configuring a remote server or headless box where a local browser cannot open, use manual copy-paste mode:
            </p>
            <CodeBlock code="$ castor auth login dropbox --manual" />
            <p>
              Open the printed URL in any browser, approve the app, and paste the authorization code back into your terminal.
            </p>

            <h2>Step 3: Test Connectivity</h2>
            <CodeBlock code="$ castor provider test my-dropbox" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Google Cloud Storage (GCS) - DUAL TRACK */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'gcs' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Storage Providers</span>
            </div>
            <h1 className="castor-article-title">Google Cloud Storage (GCS)</h1>
            <p className="castor-article-meta">
              Ultra low-cost cold storage using dedicated, least-privilege Google Cloud Service Accounts.
            </p>

            <div className="castor-callout" style={{ marginBottom: '28px' }}>
              <div className="castor-callout-header">
                <Shield size={20} />
                <span>Explicit Service Account Policy</span>
              </div>
              <p className="castor-callout-text">
                To satisfy our <strong>Explicit Over Implicit</strong> security principle, Castor strictly requires a dedicated Service Account JSON key file for GCS. Castor <strong>never</strong> silently searches environment variables or falls back to Application Default Credentials (ADC).
              </p>
            </div>

            <h2>Choose Your Setup Method</h2>
            <p>You can set up your GCS bucket and Service Account using either the <strong>gcloud CLI</strong> or directly through the <strong>Google Cloud Console Web UI</strong>:</p>

            <div className="castor-tabs">
              <button
                type="button"
                className={`castor-tab-btn ${gcsTab === 'cli' ? 'active' : ''}`}
                onClick={() => setGcsTab('cli')}
              >
                <Terminal size={14} />
                <span>Method 1: gcloud CLI</span>
              </button>
              <button
                type="button"
                className={`castor-tab-btn ${gcsTab === 'console' ? 'active' : ''}`}
                onClick={() => setGcsTab('console')}
              >
                <Cloud size={14} />
                <span>Method 2: Cloud Console (Web UI)</span>
              </button>
            </div>

            {/* TRACK 1: gcloud CLI */}
            {gcsTab === 'cli' && (
              <div>
                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">1</span>
                    <h3 className="castor-step-card-title">Create the GCS Bucket</h3>
                  </div>
                  <p>Choose a region close to you and select a cost-effective storage class (Nearline or Coldline):</p>
                  <CodeBlock
                    code={`gcloud storage buckets create gs://my-castor-coldline \\
  --location=northamerica-northeast1 \\
  --default-storage-class=NEARLINE`}
                  />
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">2</span>
                    <h3 className="castor-step-card-title">Create a Dedicated Service Account</h3>
                  </div>
                  <p>Create a dedicated identity exclusively for Castor:</p>
                  <CodeBlock
                    code={`gcloud iam service-accounts create castor-backup \\
  --description="Castor Cold Storage Backup Agent" \\
  --display-name="Castor Backup"`}
                  />
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">3</span>
                    <h3 className="castor-step-card-title">Grant Least-Privilege IAM on the Bucket</h3>
                  </div>
                  <p>Grant <code>Storage Object Admin</code> restricted strictly to this bucket:</p>
                  <CodeBlock
                    code={`# Replace YOUR_PROJECT_ID with your GCP project ID:
gcloud storage buckets add-iam-policy-binding gs://my-castor-coldline \\
  --member="serviceAccount:castor-backup@YOUR_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/storage.objectAdmin"`}
                  />
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">4</span>
                    <h3 className="castor-step-card-title">Generate and Download Key</h3>
                  </div>
                  <p>Create a JSON key and secure its file permissions:</p>
                  <CodeBlock
                    code={`mkdir -p ~/.config/castor
gcloud iam service-accounts keys create ~/.config/castor/gcs-key.json \\
  --iam-account="castor-backup@YOUR_PROJECT_ID.iam.gserviceaccount.com"
chmod 600 ~/.config/castor/gcs-key.json`}
                  />
                </div>
              </div>
            )}

            {/* TRACK 2: Google Cloud Console UI */}
            {gcsTab === 'console' && (
              <div>
                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">1</span>
                    <h3 className="castor-step-card-title">Create Bucket in Cloud Console</h3>
                  </div>
                  <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                    <li>Go to the <a href="https://console.cloud.google.com/storage/browser" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)' }}>Cloud Storage Buckets Page <ExternalLink size={12} style={{ display: 'inline' }} /></a>.</li>
                    <li>Click <strong>+ Create</strong> at the top.</li>
                    <li>Enter a globally unique name (e.g. <code>my-castor-coldline-vault</code>).</li>
                    <li><strong>Location type:</strong> Choose Region and select your nearest location (e.g. <code>northamerica-northeast1</code> or <code>us-central1</code>).</li>
                    <li><strong>Default storage class:</strong> Choose <strong>Nearline</strong> (for monthly backups) or <strong>Coldline</strong> (for long-term archives).</li>
                    <li>Keep <strong>Enforce public access prevention</strong> checked and Uniform access control enabled.</li>
                    <li>Click <strong>Create</strong>.</li>
                  </ol>
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">2</span>
                    <h3 className="castor-step-card-title">Create the Service Account</h3>
                  </div>
                  <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                    <li>Navigate to <a href="https://console.cloud.google.com/iam-admin/serviceaccounts" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)' }}>IAM & Admin → Service Accounts <ExternalLink size={12} style={{ display: 'inline' }} /></a>.</li>
                    <li>Click <strong>+ Create Service Account</strong>.</li>
                    <li>Set Service Account Name to: <code>castor-backup</code>.</li>
                    <li>Click <strong>Create and Continue</strong>.</li>
                    <li><em>Optional:</em> Skip project-wide roles (we will grant permissions directly on the bucket next for maximum security).</li>
                    <li>Click <strong>Done</strong>. Copy the email address of the new service account (e.g. <code>castor-backup@project.iam.gserviceaccount.com</code>).</li>
                  </ol>
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">3</span>
                    <h3 className="castor-step-card-title">Assign Bucket Permissions</h3>
                  </div>
                  <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                    <li>Go back to <a href="https://console.cloud.google.com/storage/browser" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)' }}>Cloud Storage Buckets <ExternalLink size={12} style={{ display: 'inline' }} /></a> and click on your bucket name.</li>
                    <li>Switch to the <strong>Permissions</strong> tab.</li>
                    <li>Click <strong>Grant Access</strong>.</li>
                    <li>In <strong>New principals</strong>, paste your service account email.</li>
                    <li>In <strong>Select a role</strong>, choose <strong>Cloud Storage → Storage Object Admin</strong>.</li>
                    <li>Click <strong>Save</strong>.</li>
                  </ol>
                </div>

                <div className="castor-step-card">
                  <div className="castor-step-card-header">
                    <span className="castor-step-badge">4</span>
                    <h3 className="castor-step-card-title">Generate and Download the JSON Key</h3>
                  </div>
                  <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                    <li>Return to <a href="https://console.cloud.google.com/iam-admin/serviceaccounts" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)' }}>IAM & Admin → Service Accounts <ExternalLink size={12} style={{ display: 'inline' }} /></a>.</li>
                    <li>Click on your <code>castor-backup</code> service account.</li>
                    <li>Select the <strong>Keys</strong> tab at the top.</li>
                    <li>Click <strong>Add Key → Create new key</strong>.</li>
                    <li>Select <strong>JSON</strong> and click <strong>Create</strong>. Your browser downloads the key file.</li>
                    <li>Move and secure the key:</li>
                  </ol>
                  <CodeBlock code={`mkdir -p ~/.config/castor&#10;mv ~/Downloads/*castor-backup*.json ~/.config/castor/gcs-key.json&#10;chmod 600 ~/.config/castor/gcs-key.json`} />
                </div>
              </div>
            )}

            <h2>Registering GCS in Castor</h2>
            <p>
              Once your JSON key is ready, add GCS using the <code>--credentials</code> flag:
            </p>
            <CodeBlock code="$ castor provider add gcs my-castor-coldline --credentials ~/.config/castor/gcs-key.json --name gcs-coldline" />

            <h2>Verifying Connectivity</h2>
            <p>Run a reachability probe:</p>
            <CodeBlock code="$ castor provider test gcs-coldline" />
            <p>Castor connects to the bucket using the key and confirms write/read reachability.</p>
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Managing Targets */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'targets' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Commands & Workflow</span>
            </div>
            <h1 className="castor-article-title">Managing Targets</h1>
            <p className="castor-article-meta">
              Registering directories, inspecting drift, renaming, and removing targets.
            </p>

            <h2>Adding Targets (`castor add`)</h2>
            <p>Protect repositories, document vaults, or notes directories:</p>
            <CodeBlock code="$ castor add ~/Work/git/castor&#10;$ castor add ~/Documents/vault&#10;$ castor add ~/Notes" />
            <p>
              By default, added targets inherit the global obfuscation setting. If you wish to retain a human-readable cleartext cloud key for a specific target, use <code>--no-obfuscate</code>:
            </p>
            <CodeBlock code="$ castor add ~/Work/git/open-source --no-obfuscate" />

            <h2>Inspecting Drift (`castor status`)</h2>
            <p>
              Inspect which targets have local commits, working tree edits, or uncommitted files compared to remote cloud vaults. Targets protected by anonymous vaults display the <code>[vault]</code> privacy indicator:
            </p>
            <CodeBlock code="$ castor status" />

            <h2>Renaming Targets & Cloud Migration (`castor mv`)</h2>
            <p>
              If you reorganize your projects locally, rename the target in Castor. Castor updates your config and <strong>automatically migrates remote archives across all cloud providers</strong>:
            </p>
            <CodeBlock code="$ castor mv my-app git/my-app" />

            <h2>Removing Targets (`castor rm`)</h2>
            <p>
              By default, <code>castor rm</code> removes only the target entry from <code>config.toml</code> while keeping remote archives intact. Pass <code>--purge</code> to also delete the remote cloud archives across all destinations:
            </p>
            <CodeBlock code={`$ castor rm my-app
$ castor rm my-app --purge`} />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Streaming Backups */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'backup' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Commands & Workflow</span>
            </div>
            <h1 className="castor-article-title">Streaming Backups (`castor push`)</h1>
            <p className="castor-article-meta">
              Streaming all changed targets concurrently to your active vaults with progress tracking.
            </p>

            <h2>Running a Backup</h2>
            <CodeBlock code="$ castor push" />
            <p>
              Castor checks change fingerprints against remote cloud state. Targets that haven't changed are skipped instantly. Changed targets are compressed, encrypted, and fanned out in parallel.
            </p>

            <h2>Preview Mode (Dry-Run)</h2>
            <p>Preview which targets have drifted without uploading anything:</p>
            <CodeBlock code="$ castor push --dry-run&#10;$ castor push -n" />

            <h2>Selective Single-Provider Backup</h2>
            <p>Push exclusively to one destination using the <code>-d</code> / <code>--dest</code> flag:</p>
            <CodeBlock code="$ castor push -d gcs-coldline&#10;$ castor push -d google-drive" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Restoring Archives */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'restore' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Commands & Workflow</span>
            </div>
            <h1 className="castor-article-title">Restoring Archives (`castor pull`)</h1>
            <p className="castor-article-meta">
              Interactive archive extractor with 100% Git fidelity.
            </p>

            <h2>Interactive Restore Picker</h2>
            <p>
              Launch the interactive restore browser. If the store contains obfuscated vault archives not listed in your local <code>config.toml</code>, Castor can unlock their encrypted sidecar manifests in memory to show real project names, original paths, and Git branches:
            </p>
            <CodeBlock code="$ castor pull" />

            <h2>Revealing Vault Names (`castor ls --decrypt`)</h2>
            <p>
              On a fresh machine or when browsing another namespace, pass <code>--decrypt</code> to reveal human-readable target names for anonymous <code>vault/&lt;hash&gt;</code> entries:
            </p>
            <CodeBlock code={`$ castor ls --decrypt
$ castor ls --all-namespaces --decrypt`} />

            <h2>Restoring to a Specific Path</h2>
            <p>
              You can restore by human target name or by vault hash. Even on a fresh install with empty local targets, Castor reads the decrypted sidecar manifest so your archive unpacks into its real project folder name (e.g. <code>~/RestoredProjects/my-app</code>) rather than a hash:
            </p>
            <CodeBlock code="$ castor pull my-app --to ~/RestoredProjects" />

            <h2>Plucking a Single File (`castor cat`)</h2>
            <p>
              Need to extract a single configuration file (e.g. <code>.env</code>) without unpacking the entire multi-gigabyte repository?
            </p>
            <CodeBlock code="$ castor cat my-app .env > .env" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Audit & Health Checks */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'audit' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Commands & Workflow</span>
            </div>
            <h1 className="castor-article-title">Auditing & Health Diagnostics</h1>
            <p className="castor-article-meta">
              In-memory cryptographic verification, system doctor, and orphan pruning.
            </p>

            <h2>Verifying Integrity (`castor verify`)</h2>
            <p>
              Streams remote cloud archives directly down into memory, decrypts with your Age key, and verifies the SHA-256 hash and tar header structure. On a fresh machine with no local targets configured yet, <code>castor verify</code> automatically discovers and verifies all archives in the active namespace:
            </p>
            <CodeBlock code="$ castor verify" />

            <h2>System Diagnostics (`castor doctor`)</h2>
            <p>
              Validates your Git CLI version, Age keys, systemd timers, and tests reachability and credentials for all storage providers:
            </p>
            <CodeBlock code="$ castor doctor" />

            <h2>Cleaning Orphan Archives (`castor prune`)</h2>
            <p>
              Finds remote archives in your cloud vaults that belong to targets you have deleted from <code>config.toml</code>:
            </p>
            <CodeBlock code="$ castor prune&#10;$ castor prune -y" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Systemd Scheduling */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'schedule' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Automation & Ecosystem</span>
            </div>
            <h1 className="castor-article-title">Systemd Automated Scheduling</h1>
            <p className="castor-article-meta">
              Native Linux user timer automation with zero background daemon overhead.
            </p>

            <h2>Enabling Daily Scheduled Backups</h2>
            <p>
              Castor creates and activates a native systemd user timer (<code>castor.timer</code>) that triggers daily at 03:00 local time:
            </p>
            <CodeBlock code="$ castor schedule enable" />

            <h2>Checking Schedule Status</h2>
            <CodeBlock code="$ castor schedule status" />

            <h2>Inspecting Backup History & Logs</h2>
            <p>View run duration, sync count, and live daemon logs:</p>
            <CodeBlock code="$ castor schedule history&#10;$ castor schedule logs -n 50&#10;$ castor schedule logs -f" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Standalone Decryption Script */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'decrypt-script' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Automation & Ecosystem</span>
            </div>
            <h1 className="castor-article-title">CLI-Free Standalone Decryption (`restore.sh`)</h1>
            <p className="castor-article-meta">
              Recover archives on any machine using standard unix tools, without installing the Castor CLI.
            </p>

            <h2>The Recovery Scenario</h2>
            <p>
              Suppose you are on a fresh machine or server that does not have Go or the Castor CLI installed. You downloaded an archive (e.g. <code>my-project.tar.zst.age</code>) from Dropbox or Google Drive.
            </p>

            <h2>One-Liner Recovery</h2>
            <p>Download and run the standalone recovery script directly:</p>
            <CodeBlock code={`curl -fsSL ${BACKUP_ORIGIN}/restore.sh | bash -s -- my-project.tar.zst.age`} />

            <h2>Plucking Single Files</h2>
            <p>Extract just a single file (e.g. <code>.env</code>) to standard output:</p>
            <CodeBlock code="./restore.sh -f .env my-project.tar.zst.age > .env" />

            <h2>Listing Contents</h2>
            <p>Inspect archive contents without unpacking:</p>
            <CodeBlock code="./restore.sh -l my-project.tar.zst.age" />
          </article>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ARTICLE: Omarchy Linux Status Bar */}
        {/* ------------------------------------------------------------------ */}
        {activeDocId === 'omarchy' && (
          <article className="castor-content">
            <div className="castor-pill" style={{ marginBottom: '12px' }}>
              <span>Automation & Ecosystem</span>
            </div>
            <h1 className="castor-article-title">Omarchy Linux Status Bar Widget</h1>
            <p className="castor-article-meta">
              Real-time backup drift indicator, system tray icon, and interactive panel for Omarchy shell.
            </p>

            <h2>Installation</h2>
            <p>If you run Omarchy Linux, install the native Quickshell plugin with one command:</p>
            <CodeBlock code="omarchy plugin add https://github.com/ostamand/omarchy-castor.git --enable" />

            <h2>Features</h2>
            <ul>
              <li><strong>Live Drift Badge:</strong> Displays the number of drifted targets right on your top bar.</li>
              <li><strong>Interactive Flyout Panel:</strong> Click to view target status, storage destinations, and storage metrics.</li>
              <li><strong>One-Click Actions:</strong> Launch <code>castor push</code>, restore files, or edit configuration directly from your desktop.</li>
            </ul>
          </article>
        )}

        {/* Next / Previous Article Navigation Footer */}
        <div className="castor-docs-nav-footer">
          {prevArticle ? (
            <button
              type="button"
              onClick={() => selectArticle(prevArticle.id)}
              className="castor-docs-nav-card"
              style={{ textAlign: 'left', cursor: 'pointer' }}
            >
              <span className="castor-docs-nav-card-label">← Previous</span>
              <span className="castor-docs-nav-card-title">{prevArticle.title}</span>
            </button>
          ) : <div />}

          {nextArticle ? (
            <button
              type="button"
              onClick={() => selectArticle(nextArticle.id)}
              className="castor-docs-nav-card"
              style={{ textAlign: 'right', cursor: 'pointer' }}
            >
              <span className="castor-docs-nav-card-label">Next →</span>
              <span className="castor-docs-nav-card-title">{nextArticle.title}</span>
            </button>
          ) : <div />}
        </div>
      </main>
    </div>
  );
};
