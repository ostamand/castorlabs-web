import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Terminal, Layers } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN } from '../../lib/routing';

const isProductionHubHost = () => {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname.toLowerCase();
  return host === 'castorlabs.app' || host === 'www.castorlabs.app';
};

export const HubHomePage: React.FC = () => {
  usePageSEO({
    title: 'Castor Labs — Private, Local-First Developer Software',
    description:
      'Independent software lab building sovereign, zero-telemetry developer utilities and desktop integrations.',
    canonicalUrl: 'https://castorlabs.app',
  });

  const prodHost = isProductionHubHost();

  return (
    <div>
      <section className="hub-hero">
        <div className="hub-container hub-hero-inner">
          <div className="hub-eyebrow">
            <Shield size={14} />
            <span>Zero-Telemetry · Local-First · Open Source</span>
          </div>
          <h1 className="hub-title">Software that respects your machine and your data.</h1>
          <p className="hub-subtitle">
            Castor Labs is an independent developer tools studio by Olivier St-Amand. Every project
            is built to run directly on your hardware with transparent open-source code, zero
            analytics, and full user sovereignty.
          </p>
        </div>
      </section>

      <section className="hub-section">
        <div className="hub-container">
          <div className="hub-section-label">Active Projects</div>

          <div className="hub-projects-grid">
            {/* Project 1: Castor Backup */}
            <article className="hub-card">
              <div className="hub-card-media">
                <picture>
                  <source srcSet="/backup/hero.webp" type="image/webp" />
                  <img
                    src="/backup/hero.png"
                    alt="Castor — Encrypted Developer Cold Storage"
                    width={1024}
                    height={768}
                  />
                </picture>
              </div>
              <div className="hub-card-body">
                <div className="hub-card-top">
                  <span className="hub-card-domain">backup.castorlabs.app</span>
                  <span className="hub-card-status">Active · MIT</span>
                </div>
                <h2 className="hub-card-title">🦫 Castor</h2>
                <p className="hub-card-desc">
                  Zero-disk, Age-encrypted cold-storage archiver for Git repositories and workspaces.
                  Streams concurrently to Google Drive, Dropbox, Google Cloud Storage, and local NAS
                  with 100% Git history &amp; stash fidelity.
                </p>
                <div className="hub-card-actions">
                  {prodHost ? (
                    <>
                      <a href={BACKUP_ORIGIN} className="hub-btn hub-btn-primary">
                        <span>Visit Castor</span>
                        <ArrowUpRight size={15} />
                      </a>
                      <a href={`${BACKUP_ORIGIN}/instructions`} className="hub-btn hub-btn-ghost">
                        <Terminal size={14} />
                        <span>Docs</span>
                      </a>
                      <a href={`${BACKUP_ORIGIN}/privacy`} className="hub-btn hub-btn-ghost">
                        <span>Privacy</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <Link to="/backup" className="hub-btn hub-btn-primary">
                        <span>Open Castor</span>
                        <ArrowUpRight size={15} />
                      </Link>
                      <Link to="/backup/instructions" className="hub-btn hub-btn-ghost">
                        <Terminal size={14} />
                        <span>Docs</span>
                      </Link>
                      <Link to="/backup/privacy" className="hub-btn hub-btn-ghost">
                        <span>Privacy</span>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </article>

            {/* Future projects placeholder */}
            <article className="hub-card hub-card-dashed">
              <div style={{ color: 'var(--h-text-muted)', marginBottom: '12px' }}>
                <Layers size={24} />
              </div>
              <h2 className="hub-card-title" style={{ color: 'var(--h-text-secondary)' }}>
                More tools in the lab
              </h2>
              <p className="hub-card-desc" style={{ marginBottom: 0 }}>
                Upcoming developer utilities, desktop plugins, and agentic workflows will live on
                their own dedicated <code>*.castorlabs.app</code> subdomains, each with transparent
                documentation and independent privacy disclosures.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
