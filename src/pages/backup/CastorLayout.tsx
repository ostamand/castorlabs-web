import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, Menu, X } from 'lucide-react';
import { useBackupPath } from '../../lib/routing';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const homePath = p('/');
  const instructionsPath = p('/instructions');
  const faqPath = p('/faq');
  const omarchyPath = p('/omarchy');
  const privacyPath = p('/privacy');
  const termsPath = p('/terms');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <div className="castor-root">
      {/* Header */}
      <header className="castor-header">
        <div className="castor-container castor-header-inner">
          <Link to={homePath} className="castor-brand">
            <img
              src="/backup/icon.webp"
              alt="Castor"
              className="castor-logo-img"
              width={32}
              height={32}
            />
            <span>CASTOR</span>
            <span className="castor-version-pill">backup</span>
          </Link>

          <nav className="castor-nav" aria-label="Primary navigation">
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

          <button
            type="button"
            className="castor-mobile-menu-btn"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="castor-mobile-drawer" aria-label="Mobile navigation">
            <div className="castor-container castor-mobile-drawer-inner">
              <Link
                to={homePath}
                className={`castor-mobile-nav-link ${location.pathname === homePath ? 'active' : ''}`}
              >
                Overview
              </Link>
              <Link
                to={instructionsPath}
                className={`castor-mobile-nav-link ${location.pathname === instructionsPath ? 'active' : ''}`}
              >
                Instructions
              </Link>
              <Link
                to={faqPath}
                className={`castor-mobile-nav-link ${location.pathname === faqPath ? 'active' : ''}`}
              >
                FAQ
              </Link>
              <Link
                to={omarchyPath}
                className={`castor-mobile-nav-link ${location.pathname === omarchyPath ? 'active' : ''}`}
              >
                Omarchy Plugin
              </Link>
              <div className="castor-mobile-drawer-divider" />
              <Link
                to={privacyPath}
                className={`castor-mobile-nav-link ${location.pathname === privacyPath ? 'active' : ''}`}
              >
                Privacy Policy
              </Link>
              <Link
                to={termsPath}
                className={`castor-mobile-nav-link ${location.pathname === termsPath ? 'active' : ''}`}
              >
                Terms of Service
              </Link>
              <a
                href="https://github.com/ostamand/castor"
                target="_blank"
                rel="noopener noreferrer"
                className="castor-mobile-nav-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <GithubIcon size={15} />
                <span>GitHub Source</span>
                <ExternalLink size={12} style={{ opacity: 0.6 }} />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>{children}</main>

      {/* Footer */}
      <footer className="castor-footer">
        <div className="castor-container castor-footer-inner">
          <div className="castor-footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
              <img
                src="/backup/icon.webp"
                alt=""
                aria-hidden="true"
                className="castor-footer-logo-img"
                width={22}
                height={22}
              />
              <span>Castor Archiver</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--c-text-muted)' }}>
                Castor Labs
              </span>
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
