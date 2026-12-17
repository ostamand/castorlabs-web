import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Copy, Check, Terminal, Zap, Shield, RefreshCw } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';

export const CastorOmarchyPage: React.FC = () => {
  const p = useBackupPath();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  usePageSEO({
    title: 'Castor on Omarchy Linux · Quickshell Status Bar Integration',
    description: 'Integrate Castor cold-storage archiver with Omarchy Linux. Native Quickshell bar widget, desktop notifications, and systemd timer inspection.',
    canonicalUrl: `${BACKUP_ORIGIN}/omarchy`,
  });

  const copy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const installCmd = 'omarchy plugin add https://github.com/ostamand/omarchy-castor.git --enable';

  return (
    <article className="castor-article">
      <div className="castor-container">
        <Link
          to={p('/')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--c-text-muted)',
            fontSize: '0.85rem',
            marginBottom: '20px',
            textDecoration: 'none'
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <header className="castor-article-header">
          <div className="castor-pill" style={{ marginBottom: '12px' }}>
            <span>Desktop Integration</span>
          </div>
          <h1 className="castor-article-title">Castor for Omarchy Linux</h1>
          <p className="castor-article-meta">
            Native Quickshell desktop status bar widget and live drift monitor for Omarchy Linux.
          </p>
        </header>

        <div className="castor-content">
          {/* Hero Feature Highlight */}
          <div
            style={{
              background: 'var(--c-surface)',
              border: '1px solid var(--c-border)',
              borderRadius: 'var(--c-radius-lg)',
              padding: '28px',
              marginBottom: '40px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <img
                src="/backup/icon.webp"
                alt="Castor"
                className="castor-logo-img"
                width={40}
                height={40}
                style={{ width: '40px', height: '40px' }}
              />
              <div>
                <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700 }}>omarchy-castor</h2>
                <span style={{ fontSize: '0.8rem', color: 'var(--c-accent)', fontFamily: 'var(--c-font-mono)' }}>
                  castor.archiver · Quickshell Plugin
                </span>
              </div>
            </div>
            <p style={{ color: 'var(--c-text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, margin: 0 }}>
              Monitors local repositories for backup drift against remote encrypted cloud archives (Google Cloud Storage, Google Drive, Dropbox, and local NAS), provides one-click push and restore triggers, checks systemd timer health, and alerts on uncommitted edits directly from your Omarchy top bar.
            </p>
          </div>

          <h2>Key Features</h2>

          <div className="castor-omarchy-features-grid">
            <div style={{ background: 'var(--c-surface-subtle)', border: '1px solid var(--c-border)', borderRadius: 'var(--c-radius-md)', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: 'var(--c-accent)' }}>
                <Zap size={18} />
                <strong style={{ color: 'var(--c-text)' }}>Live Drift Tracking</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                The Castor status bar icon stays subtle when your repositories are synced, lighting up with an amber badge whenever uncommitted changes or unpushed commits are detected.
              </p>
            </div>

            <div style={{ background: 'var(--c-surface-subtle)', border: '1px solid var(--c-border)', borderRadius: 'var(--c-radius-md)', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: 'var(--c-accent)' }}>
                <Terminal size={18} />
                <strong style={{ color: 'var(--c-text)' }}>One-Click Hotkey Actions</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Trigger immediate backups (<code>P</code>), open the interactive restore browser (<code>L</code>), verify SHA-256 integrity (<code>V</code>), or edit configuration (<code>C</code>) straight from the bar panel.
              </p>
            </div>

            <div style={{ background: 'var(--c-surface-subtle)', border: '1px solid var(--c-border)', borderRadius: 'var(--c-radius-md)', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: 'var(--c-accent)' }}>
                <Shield size={18} />
                <strong style={{ color: 'var(--c-text)' }}>Native Omarchy Theming</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Built natively with Quickshell (<code>qs.Commons</code> &amp; <code>qs.Ui</code>). Automatically inherits your active Omarchy theme colors, borders, and fonts, updating seamlessly on theme changes.
              </p>
            </div>

            <div style={{ background: 'var(--c-surface-subtle)', border: '1px solid var(--c-border)', borderRadius: 'var(--c-radius-md)', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: 'var(--c-accent)' }}>
                <RefreshCw size={18} />
                <strong style={{ color: 'var(--c-text)' }}>Scheduled Timer Inspection</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Displays native systemd user timer status, countdown to next scheduled backup, run durations, and quick links to live journal logs.
              </p>
            </div>
          </div>

          <h2>Installation</h2>
          <p>
            Install directly using the Omarchy CLI:
          </p>

          <div className="castor-code-pill" style={{ marginBottom: '28px', padding: '12px 18px' }}>
            <code style={{ fontSize: '0.88rem' }}>{installCmd}</code>
            <button
              onClick={() => copy(installCmd)}
              className="castor-copy-btn"
              title="Copy install command"
            >
              {copiedCmd === installCmd ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
            </button>
          </div>

          <h3>Manual Installation / Local Development</h3>
          <p>
            To link the plugin directly into your Omarchy configuration for local development:
          </p>

          <div className="castor-terminal">
            <div className="castor-terminal-bar">
              <div className="castor-terminal-dots">
                <div className="castor-terminal-dot" />
                <div className="castor-terminal-dot" />
                <div className="castor-terminal-dot" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>bash</span>
                <button
                  type="button"
                  onClick={() =>
                    copy(
                      'git clone https://github.com/ostamand/omarchy-castor.git ~/Work/git/omarchy-castor\nmkdir -p ~/.config/omarchy/plugins\nln -sfn ~/Work/git/omarchy-castor ~/.config/omarchy/plugins/castor.archiver\nomarchy-shell shell rescanPlugins\nomarchy plugin enable castor.archiver --section right'
                    )
                  }
                  className="castor-copy-btn"
                  title="Copy commands"
                >
                  {copiedCmd?.startsWith('git clone') ? (
                    <Check size={14} color="#34d399" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
            </div>
            <div className="castor-terminal-content">
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)', fontStyle: 'italic' }}>
                # Clone the plugin repository
              </div>
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">git clone https://github.com/ostamand/omarchy-castor.git ~/Work/git/omarchy-castor</span>
              </div>
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)', fontStyle: 'italic', marginTop: '12px' }}>
                # Link into your Omarchy plugins directory
              </div>
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">mkdir -p ~/.config/omarchy/plugins</span>
              </div>
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">ln -sfn ~/Work/git/omarchy-castor ~/.config/omarchy/plugins/castor.archiver</span>
              </div>
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)', fontStyle: 'italic', marginTop: '12px' }}>
                # Rescan and enable in the right section of the bar
              </div>
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy-shell shell rescanPlugins</span>
              </div>
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy plugin enable castor.archiver --section right</span>
              </div>
            </div>
          </div>

          <h2>Keyboard &amp; Mouse Interaction</h2>
          <table className="castor-table">
            <thead>
              <tr>
                <th>Trigger</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Left Click</strong> (Bar)</td>
                <td>Toggle the interactive Castor popup panel</td>
              </tr>
              <tr>
                <td><strong>Middle Click</strong> (Bar)</td>
                <td>Force instant refresh of local target drift and remote cloud state</td>
              </tr>
              <tr>
                <td><strong>Right Click</strong> (Bar)</td>
                <td>Send a desktop notification summarizing active backup status</td>
              </tr>
              <tr>
                <td><code>p</code> / <code>P</code> (Panel)</td>
                <td>Trigger immediate <code>castor push</code> streaming backup in your terminal</td>
              </tr>
              <tr>
                <td><code>l</code> / <code>L</code> (Panel)</td>
                <td>Launch <code>castor pull</code> interactive archive browser and file extractor</td>
              </tr>
              <tr>
                <td><code>v</code> / <code>V</code> (Panel)</td>
                <td>Run <code>castor verify</code> in-memory decryptability and SHA-256 integrity check</td>
              </tr>
              <tr>
                <td><code>c</code> / <code>C</code> (Panel)</td>
                <td>Open <code>castor config edit</code> in your terminal editor with validation</td>
              </tr>
              <tr>
                <td><code>r</code> / <code>R</code> (Panel)</td>
                <td>Refresh status cache</td>
              </tr>
              <tr>
                <td><code>Esc</code> (Panel)</td>
                <td>Close panel</td>
              </tr>
            </tbody>
          </table>

          <h2>Shell IPC &amp; CLI Control</h2>
          <p>
            You can summon, inspect, or trigger the widget programmatically via Omarchy shell IPC:
          </p>

          <div className="castor-terminal">
            <div className="castor-terminal-bar">
              <div className="castor-terminal-dots">
                <div className="castor-terminal-dot" />
                <div className="castor-terminal-dot" />
                <div className="castor-terminal-dot" />
              </div>
              <span>bash</span>
            </div>
            <div className="castor-terminal-content">
              <div className="castor-terminal-line">
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy-shell shell toggle castor.archiver</span>
              </div>
              <div className="castor-terminal-line" style={{ marginTop: '10px' }}>
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy-shell castor.archiver status</span>
              </div>
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)' }}>
                synced · 8 targets · next run in 4h
              </div>
              <div className="castor-terminal-line" style={{ marginTop: '10px' }}>
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy-shell castor.archiver push</span>
              </div>
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)' }}>
                Launched streaming push in background...
              </div>
              <div className="castor-terminal-line" style={{ marginTop: '10px' }}>
                <span className="castor-terminal-prompt">$</span>
                <span className="castor-terminal-cmd">omarchy-shell castor.archiver refresh</span>
              </div>
              <div className="castor-terminal-line" style={{ color: 'var(--c-text-muted)' }}>
                Status refreshed.
              </div>
            </div>
          </div>

          <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--c-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <Link to={p('/')} className="castor-btn castor-btn-secondary">
              <ArrowLeft size={16} />
              <span>Back to Castor Overview</span>
            </Link>
            <a
              href="https://github.com/ostamand/omarchy-castor"
              target="_blank"
              rel="noopener noreferrer"
              className="castor-btn castor-btn-primary"
            >
              <span>View Plugin on GitHub</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
