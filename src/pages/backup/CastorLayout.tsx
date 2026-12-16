import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { HUB_ORIGIN, useBackupPath } from '../../lib/routing';
import './castor.css';

interface CastorLayoutProps {
  children: React.ReactNode;
}

const GithubIcon: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const CastorLayout: React.FC<CastorLayoutProps> = ({ children }) => {
  const location = useLocation();
  const p = useBackupPath();

  const homePath = p('/');
  const instructionsPath = p('/instructions');
  const faqPath = p('/faq');
  const omarchyPath = p('/omarchy');
  const privacyPath = p('/privacy');
  const termsPath = p('/terms');

  return (
    <div className="castor-root">
      {/* Header */}
      <header className="castor-header">
        <div className="castor-container castor-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to={homePath} className="castor-brand">
              <span className="castor-logo-badge">🦫</span>
              <span>CASTOR</span>
              <span className="castor-version-pill">backup</span>
            </Link>
            <a
              href={HUB_ORIGIN}
              style={{
                fontSize: '0.78rem',
                color: 'var(--c-text-muted)',
                borderLeft: '1px solid var(--c-border)',
                paddingLeft: '12px',
              }}
              title="Castor Labs"
            >
              by Castor Labs
            </a>
          </div>

          <nav className="castor-nav">
            <Link
              to={homePath}
              className={`castor-nav-link ${location.pathname === homePath ? 'active' : ''}`}
            >
              Overview
            </Link>
            <Link
              to={instructionsPath}
              className={`castor-nav-link ${location.pathname === instructionsPath ? 'active' : ''}`}
            >
              Instructions
            </Link>
            <Link
              to={faqPath}
              className={`castor-nav-link ${location.pathname === faqPath ? 'active' : ''}`}
            >
              FAQ
            </Link>
            <Link
              to={omarchyPath}
              className={`castor-nav-link ${location.pathname === omarchyPath ? 'active' : ''}`}
            >
              Omarchy
            </Link>
            <a
              href="https://github.com/ostamand/castor"
              target="_blank"
              rel="noopener noreferrer"
              className="castor-nav-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
              <ExternalLink size={12} style={{ opacity: 0.6 }} />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>{children}</main>

      {/* Footer */}
      <footer className="castor-footer">
        <div className="castor-container castor-footer-inner">
          <div className="castor-footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
              <span>🦫 Castor Archiver</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <a
                href={HUB_ORIGIN}
                style={{ fontSize: '0.85rem', color: 'var(--c-text-muted)' }}
              >
                Castor Labs
              </a>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--c-text-muted)' }}>
              Effortless, encrypted developer cold storage. MIT Licensed.
            </p>
          </div>

          <div className="castor-footer-links">
            <Link to={instructionsPath} className="castor-footer-link">
              Instructions
            </Link>
            <Link to={faqPath} className="castor-footer-link">
              FAQ
            </Link>
            <Link to={omarchyPath} className="castor-footer-link">
              Omarchy Plugin
            </Link>
            <Link to={privacyPath} className="castor-footer-link">
              Privacy Policy
            </Link>
            <Link to={termsPath} className="castor-footer-link">
              Terms of Service
            </Link>
            <a
              href="https://github.com/ostamand/castor"
              target="_blank"
              rel="noopener noreferrer"
              className="castor-footer-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <GithubIcon size={14} />
              <span>Source</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
