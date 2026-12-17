import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Copy,
  Check,
  ArrowRight
} from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';

type DemoTab = 'onboard' | 'cat' | 'scan' | 'schedule';

interface DemoItem {
  id: DemoTab;
  tabLabel: string;
  title: string;
  subtitle: string;
  command: string;
  mp4: string;
  webm: string;
  gif: string;
}

const DEMOS: DemoItem[] = [
  {
    id: 'onboard',
    tabLabel: '1. Multi-Cloud Broadcast',
    title: 'Multi-Cloud Broadcast',
    subtitle: 'Initialize client-side Age encryption, pair storage destinations without friction, and stream git repositories simultaneously to cloud and local vaults with zero intermediate disk staging.',
    command: 'castor push',
    mp4: '/backup/demos/demo-1-onboard.mp4',
    webm: '/backup/demos/demo-1-onboard.webm',
    gif: '/backup/demos/demo-1-onboard.gif',
  },
  {
    id: 'cat',
    tabLabel: '2. Pluck Secret (In-Memory)',
    title: 'Pluck Secret (In-Memory)',
    subtitle: 'Extract credentials from remote .env files directly into stdout or Unix pipes in milliseconds without downloading the archive or touching local disk.',
    command: 'castor cat api-backend .env | grep STRIPE_SECRET_KEY',
    mp4: '/backup/demos/demo-2-cat-secret.mp4',
    webm: '/backup/demos/demo-2-cat-secret.webm',
    gif: '/backup/demos/demo-2-cat-secret.gif',
  },
  {
    id: 'scan',
    tabLabel: '3. Workspace Discovery',
    title: 'Workspace Discovery',
    subtitle: 'Auto-discover repositories across your entire directory tree, filter out gigabytes of disposable build junk (node_modules, .venv, target/), and push concurrently with multi-worker concurrency.',
    command: 'castor add ~/Work --scan',
    mp4: '/backup/demos/demo-3-scan-push.mp4',
    webm: '/backup/demos/demo-3-scan-push.webm',
    gif: '/backup/demos/demo-3-scan-push.gif',
  },
  {
    id: 'schedule',
    tabLabel: '4. Automated Schedule & History',
    title: 'Automated Schedule & History',
    subtitle: 'Enable automated backups in seconds with native Linux systemd user timers (daily at 3 AM, AC power only, idle I/O priority) and inspect execution metrics with full audit history.',
    command: 'castor schedule on',
    mp4: '/backup/demos/demo-4-schedule.mp4',
    webm: '/backup/demos/demo-4-schedule.webm',
    gif: '/backup/demos/demo-4-schedule.gif',
  },
];

export const CastorHomePage: React.FC = () => {
  const p = useBackupPath();
  const [copied, setCopied] = useState(false);
  const [copiedCmdIndex, setCopiedCmdIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<DemoTab>('onboard');
  const installCmd = `curl -fsSL ${BACKUP_ORIGIN}/install.sh | bash`;

  const currentDemo = useMemo(() => DEMOS.find((d) => d.id === activeTab) ?? DEMOS[0], [activeTab]);

  const castorJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Castor',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS',
    description:
      'Fast, private, daemon-free cold-storage archiver for Git repositories, branch heads, and stashes with Age encryption and multi-cloud sync.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    url: BACKUP_ORIGIN,
    downloadUrl: `${BACKUP_ORIGIN}/install.sh`,
    author: {
      '@type': 'Organization',
      name: 'Castor Labs',
      url: BACKUP_ORIGIN,
    },
  }), []);

  usePageSEO({
    title: 'Castor · Effortless, Private Backups to the Storage You Already Own',
    description:
      'Stream encrypted backups of your files, directories, and Git repositories directly to Google Drive, GCS, Dropbox, or local NAS—or all of them at the same time. Age encrypted, lightning-fast, and completely daemon-free.',
    canonicalUrl: BACKUP_ORIGIN,
    jsonLd: castorJsonLd,
  });

  const copyInstall = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyCommand = (cmd: string, idx: number) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmdIndex(idx);
    setTimeout(() => setCopiedCmdIndex(null), 2000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="castor-hero">
        <div className="castor-container">
          <div className="castor-hero-split">
            <div className="castor-hero-copy">
              <img
                src="/backup/title-hero.webp"
                alt="Effortless, Private Backups to the Storage You Already Own"
                className="castor-hero-title-img"
                width={1080}
                height={366}
              />
              <h1 className="castor-sr-only">
                Effortless, Private Backups to the Storage You Already Own
              </h1>

              <p className="castor-hero-lead">
                Stream encrypted backups of your projects, directories, and Git repositories directly to{' '}
                <strong className="castor-lead-dest">Google Drive</strong>,{' '}
                <strong className="castor-lead-dest">GCS</strong>,{' '}
                <strong className="castor-lead-dest">Dropbox</strong>, or your{' '}
                <strong className="castor-lead-dest">home drive</strong>—or all of them at the same time.
              </p>

              <div className="castor-hero-actions">
                <a href="#install" className="castor-btn-custom-install" aria-label="Install Castor">
                  <img
                    src="/backup/btn-install.webp"
                    alt="Install Castor"
                    className="castor-btn-install-img"
                    width={825}
                    height={325}
                  />
                </a>
                <Link to={p('/instructions')} className="castor-btn castor-btn-secondary castor-hero-btn-secondary">
                  <span>Setup Instructions</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to={p('/faq')} className="castor-btn castor-btn-secondary castor-hero-btn-secondary">
                  <span>FAQ</span>
                </Link>
              </div>

              <div className="castor-hero-meta">
                <span>Age Encrypted</span>
                <span aria-hidden="true">·</span>
                <span>Zero-Disk Streaming</span>
                <span aria-hidden="true">·</span>
                <span>100% Git Fidelity</span>
                <span aria-hidden="true">·</span>
                <span>MIT Open Source</span>
              </div>
            </div>

            {/* Official 4:3 Hero Artwork Banner */}
            <div className="castor-hero-media">
              <div className="castor-hero-banner-wrap">
                <div className="castor-hero-banner">
                  <picture>
                    <source srcSet="/backup/hero.webp" type="image/webp" />
                    <img
                      src="/backup/hero.png"
                      alt="Castor - Sovereign Cold Storage Engine"
                      className="castor-hero-image"
                      width={1024}
                      height={768}
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Terminal Showcase Section */}
      <section className="castor-container">
        <div className="castor-terminal-showcase">
          <div className="castor-terminal-header-text">
            <div className="castor-action-title-wrap">
              <img
                src="/backup/title-action.webp"
                alt="Watch Castor in Action"
                className="castor-action-title-img"
                width={878}
                height={96}
              />
              <h2 className="castor-sr-only">Watch Castor in Action</h2>
            </div>
            <p className="castor-terminal-subtitle">
              Zero intermediate disk staging. Switch between the interactive recordings below to see Castor in action — from multi-cloud broadcast and zero-download secret recovery to workspace auto-discovery and automated systemd scheduling.
            </p>
          </div>

          <div className="castor-terminal-window">
            <div className="castor-demo-tabs-bar">
              {DEMOS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setActiveTab(d.id)}
                  className={`castor-terminal-tab ${activeTab === d.id ? 'active' : ''}`}
                >
                  {d.tabLabel}
                </button>
              ))}
            </div>

            {/* Context Header for Active Demo */}
            <div className="castor-demo-context-header">
              <div className="castor-demo-header-top">
                <h3 className="castor-demo-title">{currentDemo.title}</h3>
                <div className="castor-demo-cmd-pill">
                  <span className="castor-prompt-symbol">$</span>
                  <code>{currentDemo.command}</code>
                  <button
                    onClick={() => copyCommand(currentDemo.command, 99)}
                    className="castor-copy-btn"
                    title="Copy command"
                  >
                    {copiedCmdIndex === 99 ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
                  </button>
                </div>
              </div>
              <p className="castor-demo-subtitle">{currentDemo.subtitle}</p>
            </div>

            {/* Interactive Video Player */}
            <div className="castor-demo-player-container">
              <div className="castor-demo-video-wrapper">
                <video
                  key={currentDemo.id}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="castor-demo-video"
                  poster={currentDemo.gif}
                >
                  <source src={currentDemo.mp4} type="video/mp4" />
                  <source src={currentDemo.webm} type="video/webm" />
                  <img src={currentDemo.gif} alt={currentDemo.title} className="castor-demo-fallback" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Straight to the Point: Command Showcase */}
      <section className="castor-container" style={{ padding: '40px 0 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="castor-action-title-wrap">
            <img
              src="/backup/title-one-command.webp"
              alt="One Command for Everything"
              className="castor-one-command-title-img"
              width={912}
              height={97}
            />
            <h2 className="castor-sr-only">One Command for Everything</h2>
          </div>
          <p className="castor-commands-subtitle">
            No complicated configuration syntax, no background daemons, and no clunky web consoles.
          </p>
        </div>

        <div className="castor-commands-flow">
          <div className="castor-command-step">
            <div className="castor-command-header">
              <span className="castor-step-badge">01</span>
              <h3 className="castor-command-title">Add projects with zero junk</h3>
            </div>
            <div className="castor-code-pill">
              <div>
                <span style={{ color: 'var(--c-text-muted)', marginRight: '8px', userSelect: 'none' }}>$</span>
                <code>castor add --scan ~/Work</code>
              </div>
              <button
                onClick={() => copyCommand('castor add --scan ~/Work', 1)}
                className="castor-copy-btn"
                title="Copy command"
              >
                {copiedCmdIndex === 1 ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
              </button>
            </div>
            <p className="castor-command-desc">
              Auto-discovers Git repositories and automatically ignores <code>node_modules</code>, <code>target/</code>, and <code>.venv</code> out of the box.
            </p>
          </div>

          <div className="castor-command-step">
            <div className="castor-command-header">
              <span className="castor-step-badge">02</span>
              <h3 className="castor-command-title">Use your storage — or do them all</h3>
            </div>
            <div className="castor-code-pill">
              <div>
                <span style={{ color: 'var(--c-text-muted)', marginRight: '8px', userSelect: 'none' }}>$</span>
                <code>castor auth login</code>
              </div>
              <button
                onClick={() => copyCommand('castor auth login', 2)}
                className="castor-copy-btn"
                title="Copy command"
              >
                {copiedCmdIndex === 2 ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
              </button>
            </div>
            <p className="castor-command-desc">
              Back up directly to your idle Google Drive (2–5 TB), Dropbox App Folder, cheap GCS Archive ($0.0012/GB), or local NAS—or mirror to all of them at once with zero new subscriptions.
            </p>
          </div>

          <div className="castor-command-step">
            <div className="castor-command-header">
              <span className="castor-step-badge">03</span>
              <h3 className="castor-command-title">Back up everything in one pass</h3>
            </div>
            <div className="castor-code-pill">
              <div>
                <span style={{ color: 'var(--c-text-muted)', marginRight: '8px', userSelect: 'none' }}>$</span>
                <code>castor push</code>
              </div>
              <button
                onClick={() => copyCommand('castor push', 3)}
                className="castor-copy-btn"
                title="Copy command"
              >
                {copiedCmdIndex === 3 ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
              </button>
            </div>
            <p className="castor-command-desc">
              Streams encrypted snapshots of full Git history, branches, stashes, and uncommitted WIP edits in RAM straight to all your cloud destinations.
            </p>
          </div>

          <div className="castor-command-step">
            <div className="castor-command-header">
              <span className="castor-step-badge">04</span>
              <h3 className="castor-command-title">Inspect without downloading</h3>
            </div>
            <div className="castor-code-pill">
              <div>
                <span style={{ color: 'var(--c-text-muted)', marginRight: '8px', userSelect: 'none' }}>$</span>
                <code>castor cat my-app src/index.ts</code>
              </div>
              <button
                onClick={() => copyCommand('castor cat my-app src/index.ts', 4)}
                className="castor-copy-btn"
                title="Copy command"
              >
                {copiedCmdIndex === 4 ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
              </button>
            </div>
            <p className="castor-command-desc">
              Decrypts and pipes any individual file straight to stdout in milliseconds—no downloading multi-gigabyte cloud archives.
            </p>
          </div>
        </div>

        {/* Core Principles */}
        <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: '48px', marginTop: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="castor-action-title-wrap">
              <img
                src="/backup/title-principles.webp"
                alt="Built on Uncompromising Principles"
                className="castor-principles-title-img"
                width={947}
                height={86}
              />
              <h3 className="castor-sr-only">Built on Uncompromising Principles</h3>
            </div>
            <p className="castor-principles-subtitle">
              Sovereign, private, and developer-first. Castor is designed from the ground up around six foundational principles.
            </p>
          </div>

          <div className="castor-contrast-grid">
            <div className="castor-contrast-item">
              <div className="castor-contrast-name">💰 Use Storage You Already Own</div>
              <div className="castor-contrast-desc">
                Why pay for another monthly backup subscription? Back up to idle Google Drive (2–5 TB), rock-bottom GCS Archive ($0.0012/GB), or your local drive for $0.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">🔐 Zero-Knowledge &amp; Anonymous Vaults</div>
              <div className="castor-contrast-desc">
                Everything is encrypted locally with modern Age cryptography. Remote paths are obfuscated with HMAC-SHA256 into anonymous cloud vaults (<code>namespace/vault/&lt;hash&gt;</code>). Cloud providers never see your code, files, or project names.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">🎯 Explicit Targets &amp; Multi-Destination</div>
              <div className="castor-contrast-desc">
                Your data stays wherever it lives—no dragging projects into a special sync folder. Explicitly define what gets saved, and stream to multiple destinations simultaneously in a single pass.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">🧘 You're in Control Always</div>
              <div className="castor-contrast-desc">
                Zero background daemons eating 500 MB of RAM, indexing files during <code>git rebase</code>, or draining your battery. Backups run only when you push—or on lightweight, native system timers.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">📦 100% Git Fidelity &amp; Clean Archives</div>
              <div className="castor-contrast-desc">
                Preserves full commit history, local branch heads, dirty WIP edits, and active stashes (<code>refs/stash</code>) bundled together—while automatically ignoring disposable build junk (<code>node_modules</code>, <code>target/</code>).
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">⚡ Direct In-Memory Streaming</div>
              <div className="castor-contrast-desc">
                Archives are compressed with Zstandard and encrypted on-the-fly straight from RAM into cloud streams. Zero massive staging tarballs filling up your SSD.
              </div>
            </div>
          </div>
        </div>

        {/* Extensibility & 100% Open Source */}
        <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: '48px', marginTop: '48px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="castor-action-title-wrap">
              <img
                src="/backup/title-opensource.webp"
                alt="Extensible & 100% Open Source"
                className="castor-opensource-title-img"
                width={890}
                height={77}
              />
              <h3 className="castor-sr-only">Extensible &amp; 100% Open Source</h3>
            </div>
            <p className="castor-opensource-subtitle">
              Built for developers who value sovereignty, transparency, and modern agentic workflows.
            </p>
          </div>

          <div className="castor-headlines-grid" style={{ marginBottom: 0 }}>
            <div className="castor-headline-item">
              <span className="castor-headline-num">✦</span>
              <div>
                <h4 className="castor-headline-title">Customize Manually or via AI Agents</h4>
                <p className="castor-headline-sub">
                  Edit your <code>config.toml</code> directly, or let autonomous coding agents (like Google Antigravity, Claude Code, or Cursor) configure targets, add storage backends, and run backups for you using Castor's native bundled skills (<code>.agents/skills/castor-cli</code>).
                </p>
              </div>
            </div>

            <div className="castor-headline-item">
              <span className="castor-headline-num">✦</span>
              <div>
                <h4 className="castor-headline-title">100% Open Source — Review Everything</h4>
                <p className="castor-headline-sub">
                  MIT licensed with zero telemetry, zero analytics SDKs, and zero closed-source binaries. Inspect every line of Go code, audit our <code>age</code> (X25519) cryptographic pipeline yourself, and build directly from source.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Omarchy Desktop Plugin Banner */}
        <div className="castor-omarchy-banner">
          <div className="castor-omarchy-content">
            <img
              src="/backup/icon.webp"
              alt="Castor"
              className="castor-omarchy-icon-img"
              width={44}
              height={44}
            />
            <div className="castor-omarchy-text">
              <div className="castor-omarchy-heading">
                <strong className="castor-omarchy-title">Using Omarchy Linux?</strong>
              </div>
              <p className="castor-omarchy-desc">
                Get live backup drift monitoring, one-click push triggers, and instant archive restoration directly from your Hyprland status bar.
              </p>
            </div>
          </div>
          <div className="castor-omarchy-action">
            <Link to={p('/omarchy')} className="castor-btn-custom-install" aria-label="Explore Omarchy">
              <img
                src="/backup/btn-omarchy.webp"
                alt="Explore Omarchy"
                className="castor-btn-omarchy-img"
                width={822}
                height={322}
              />
            </Link>
          </div>
        </div>
      </section>

      <section id="install" className="castor-container" style={{ padding: '20px 0 60px' }}>
        <div className="castor-install-section">
          <div className="castor-action-title-wrap">
            <img
              src="/backup/title-install.webp"
              alt="Install Castor in Seconds"
              className="castor-install-title-img"
              width={898}
              height={96}
            />
            <h2 className="castor-sr-only">Install Castor in Seconds</h2>
          </div>
          <p className="castor-install-subtitle">
            Single static Go binary for Linux and macOS. Installs to <code>~/.local/bin/castor</code> with zero root privileges required.
          </p>

          <div className="castor-install-box">
            <code>{installCmd}</code>
            <button
              onClick={copyInstall}
              className="castor-copy-btn"
              title="Copy install command"
            >
              {copied ? <Check size={16} color="#34d399" /> : <Copy size={16} />}
            </button>
          </div>

          <div className="castor-steps">
            <div>
              <div className="castor-step-num">STEP 01</div>
              <div className="castor-step-title">Initialize Storage</div>
              <div className="castor-step-desc">
                Run <code>castor init</code> to generate your sovereign age encryption keypair and default configuration.
              </div>
            </div>

            <div>
              <div className="castor-step-num">STEP 02</div>
              <div className="castor-step-title">Register Targets</div>
              <div className="castor-step-desc">
                Run <code>castor add ~/Work/git/my-app</code> to register repositories or folders for tracking.
              </div>
            </div>

            <div>
              <div className="castor-step-num">STEP 03</div>
              <div className="castor-step-title">Push & Stream</div>
              <div className="castor-step-desc">
                Run <code>castor push</code> to stream encrypted archives directly to your cloud destinations.
              </div>
            </div>
          </div>

          <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
            <Link to={p('/instructions')} className="castor-btn-custom-install" aria-label="View Instructions">
              <img
                src="/backup/btn-instructions.webp"
                alt="View Instructions"
                className="castor-btn-install-img"
                width={822}
                height={322}
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
