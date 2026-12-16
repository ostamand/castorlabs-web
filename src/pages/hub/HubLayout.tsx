import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './hub.css';

interface HubLayoutProps {
  children: React.ReactNode;
}

export const HubLayout: React.FC<HubLayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="hub-root">
      <header className="hub-header">
        <div className="hub-container hub-header-inner">
          <Link to="/" className="hub-brand">
            <span aria-hidden="true">🦫</span>
            <span>CASTOR LABS</span>
            <span className="hub-brand-tag">castorlabs.app</span>
          </Link>

          <nav className="hub-nav">
            <Link to="/" className={`hub-nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              Projects
            </Link>
            <Link
              to="/privacy"
              className={`hub-nav-link ${location.pathname === '/privacy' ? 'active' : ''}`}
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className={`hub-nav-link ${location.pathname === '/terms' ? 'active' : ''}`}
            >
              Terms
            </Link>
            <a
              href="https://github.com/ostamand"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-nav-link"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="hub-footer">
        <div className="hub-container hub-footer-inner">
          <div>
            <strong>🦫 Castor Labs</strong> · Local-first, open-source developer tools by Olivier St-Amand
          </div>
          <div className="hub-footer-links">
            <a href="https://backup.castorlabs.app">Castor Backup</a>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <a href="mailto:olivier@ostamand.com">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
