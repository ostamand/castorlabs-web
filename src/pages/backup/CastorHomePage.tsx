import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Copy,
  Check,
  ArrowRight,
  Terminal,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';
import { AGENT_GUIDE_PATH, AGENT_SETUP_PROMPT } from './agentPrompt';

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
    tabLabel: '1. Setup & First Backup',
    title: 'Set up once, back up everywhere',
    subtitle: 'Generate your Age encryption key, connect local or cloud storage, and stream encrypted backups to every destination at once.',
    command: 'castor push',
    mp4: '/backup/demos/demo-1-onboard.mp4',
    webm: '/backup/demos/demo-1-onboard.webm',
    gif: '/backup/demos/demo-1-onboard.gif',
  },
  {
    id: 'cat',
    tabLabel: '2. Grab a Single File',
    title: 'Read any file without downloading the backup',
    subtitle: 'Need a key from an old .env file? Decrypt and print a single file straight to your terminal in milliseconds, with no full download required.',
    command: 'castor cat api-backend .env | grep STRIPE_SECRET_KEY',
    mp4: '/backup/demos/demo-2-cat-secret.mp4',
    webm: '/backup/demos/demo-2-cat-secret.webm',
    gif: '/backup/demos/demo-2-cat-secret.gif',
  },
  {
    id: 'scan',
    tabLabel: '3. Scan All Repos',
    title: 'Add every repo in a folder, skip the junk',
    subtitle: 'Point Castor at your projects folder to find every Git repo automatically, skip node_modules, .venv, and target/, and back them all up in parallel.',
    command: 'castor add ~/Work --scan',
    mp4: '/backup/demos/demo-3-scan-push.mp4',
    webm: '/backup/demos/demo-3-scan-push.webm',
    gif: '/backup/demos/demo-3-scan-push.gif',
  },
  {
    id: 'schedule',
    tabLabel: '4. Automatic Backups',
    title: 'Run automatically on a schedule',
    subtitle: 'Turn on daily background backups with a native Linux systemd timer (3 AM on AC power, zero idle RAM) and view past run history anytime.',
    command: 'castor schedule on',
    mp4: '/backup/demos/demo-4-schedule.mp4',
    webm: '/backup/demos/demo-4-schedule.webm',
    gif: '/backup/demos/demo-4-schedule.gif',
  },
];

export const CastorHomePage: React.FC = () => {
  const p = useBackupPath();
  const [installMode, setInstallMode] = useState<'terminal' | 'agent'>('terminal');
  const [copied, setCopied] = useState(false);
  const [copiedAgent, setCopiedAgent] = useState(false);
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
      'Stream encrypted backups of your files, directories, and Git repositories directly to Google Drive, GCS, Dropbox, or local NAS, or all of them at the same time. Age encrypted, lightning-fast, and completely daemon-free.',
    canonicalUrl: BACKUP_ORIGIN,
    jsonLd: castorJsonLd,
  });

  const copyInstall = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyAgentPrompt = () => {
    navigator.clipboard.writeText(AGENT_SETUP_PROMPT);
    setCopiedAgent(true);
    setTimeout(() => setCopiedAgent(false), 2000);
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
                width={1400}
                height={425}
              />
              <h1 className="castor-sr-only">
                Effortless, Private Backups to the Storage You Already Own
              </h1>

              <p className="castor-hero-lead">
                Stream encrypted backups of your projects, directories, and Git repositories directly to{' '}
                <strong className="castor-lead-dest">Google Drive</strong>,{' '}
                <strong className="castor-lead-dest">GCS</strong>,{' '}
                <strong className="castor-lead-dest">Dropbox</strong>, or your{' '}
                <strong className="castor-lead-dest">home drive</strong>, or all of them at the same time.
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
                width={1400}
                height={160}
              />
              <h2 className="castor-sr-only">Watch Castor in Action</h2>
            </div>
            <p className="castor-terminal-subtitle">
              Real terminal recordings showing how to set up Castor, grab a single file from a remote backup, scan a folder of repos, or run automatic daily backups.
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
              width={1400}
              height={135}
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
              <h3 className="castor-command-title">Use your storage, or use them all</h3>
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
              Back up directly to your idle Google Drive (2–5 TB), Dropbox App Folder, cheap GCS Archive ($0.0012/GB), or local NAS, or mirror to all of them at once with zero new subscriptions.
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
              Decrypts and pipes any individual file straight to stdout in milliseconds without downloading multi-gigabyte cloud archives.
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
                width={1400}
                height={118}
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
                Your data stays wherever it lives, with no dragging projects into a special sync folder. Explicitly define what gets saved, and stream to multiple destinations simultaneously in a single pass.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">🧘 You're in Control Always</div>
              <div className="castor-contrast-desc">
                Zero background daemons eating 500 MB of RAM, indexing files during <code>git rebase</code>, or draining your battery. Backups run only when you push, or on lightweight native system timers.
              </div>
            </div>

            <div className="castor-contrast-item">
              <div className="castor-contrast-name">📦 100% Git Fidelity &amp; Clean Archives</div>
              <div className="castor-contrast-desc">
                Preserves full commit history, local branch heads, dirty WIP edits, and active stashes (<code>refs/stash</code>) bundled together, while automatically ignoring disposable build junk (<code>node_modules</code>, <code>target/</code>).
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
                width={1400}
                height={131}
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
                <h4 className="castor-headline-title">100% Open Source, Review Everything</h4>
                <p className="castor-headline-sub">
                  MIT licensed with zero telemetry, zero analytics SDKs, and zero closed-source binaries. Inspect every line of Go code, audit our <code>age</code> (X25519) cryptographic pipeline yourself, and build directly from source.
                </p>
              </div>
            </div>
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
              width={1400}
              height={166}
            />
            <h2 className="castor-sr-only">Install Castor in Seconds</h2>
          </div>
          <p className="castor-install-subtitle">
            Single static Go binary for Linux and macOS. Install straight from your terminal, or let your coding agent walk you through setup.
          </p>

          <div className="castor-install-tabs-wrap">
            <div className="castor-tabs" role="tablist" aria-label="Installation method">
              <button
                type="button"
                role="tab"
                aria-selected={installMode === 'terminal'}
                className={`castor-tab-btn ${installMode === 'terminal' ? 'active' : ''}`}
                onClick={() => setInstallMode('terminal')}
              >
                <Terminal size={14} />
                <span>Terminal</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={installMode === 'agent'}
                className={`castor-tab-btn ${installMode === 'agent' ? 'active' : ''}`}
                onClick={() => setInstallMode('agent')}
              >
                <Sparkles size={14} />
                <span>AI Agent</span>
              </button>
            </div>
          </div>

          {installMode === 'terminal' ? (
            <>
              <div className="castor-install-box">
                <code>{installCmd}</code>
                <button
                  type="button"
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
                    Run <code>castor add &lt;path&gt;</code> (e.g. <code>~/projects/my-app</code>) to choose which repositories or folders to back up.
                  </div>
                </div>

                <div>
                  <div className="castor-step-num">STEP 03</div>
                  <div className="castor-step-title">Push &amp; Stream</div>
                  <div className="castor-step-desc">
                    Run <code>castor push</code> to stream encrypted archives directly to your cloud destinations.
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="castor-agent-box">
                <p className="castor-agent-prompt-text">{AGENT_SETUP_PROMPT}</p>
                <button
                  type="button"
                  onClick={copyAgentPrompt}
                  className="castor-agent-copy-btn"
                  title="Copy agent prompt"
                >
                  {copiedAgent ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                  <span>{copiedAgent ? 'Copied' : 'Copy prompt'}</span>
                </button>
              </div>

              <div className="castor-agent-meta">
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

              <div className="castor-steps">
                <div>
                  <div className="castor-step-num">STEP 01</div>
                  <div className="castor-step-title">Install &amp; Verify</div>
                  <div className="castor-step-desc">
                    Your agent checks your OS, asks before running <code>install.sh</code>, and verifies the binary with <code>castor doctor</code>.
                  </div>
                </div>

                <div>
                  <div className="castor-step-num">STEP 02</div>
                  <div className="castor-step-title">Keep Keys Out of Chat</div>
                  <div className="castor-step-desc">
                    Your agent hands off <code>castor init</code> to your own terminal so your <code>AGE-SECRET-KEY</code> never enters LLM context.
                  </div>
                </div>

                <div>
                  <div className="castor-step-num">STEP 03</div>
                  <div className="castor-step-title">Connect, Scan &amp; Push</div>
                  <div className="castor-step-desc">
                    Guided provider setup, <code>--dry-run</code> folder previews before adding targets, and optional daily scheduling.
                  </div>
                </div>
              </div>
            </>
          )}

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
