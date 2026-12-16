import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN } from '../../lib/routing';

export const HubTermsPage: React.FC = () => {
  usePageSEO({
    title: 'Terms of Service · Castor Labs',
    description: 'Terms of Service for Castor Labs (castorlabs.app) and its open-source projects.',
    canonicalUrl: 'https://castorlabs.app/terms',
  });

  return (
    <article className="hub-legal">
      <div className="hub-container-narrow">
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--h-text-muted)',
            fontSize: '0.86rem',
            marginBottom: '20px',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Castor Labs</span>
        </Link>

        <h1>Terms of Service — Castor Labs</h1>
        <p className="hub-legal-meta">
          Effective Date: December 16, 2026 · Operated by Olivier St-Amand (castorlabs.app)
        </p>

        <h2>1. Scope</h2>
        <p>
          These terms govern your use of the <code>castorlabs.app</code> hub website. Individual
          software products published by Castor Labs are governed by their respective open-source
          licenses and product-specific Terms of Service:
        </p>
        <ul>
          <li>
            <strong>Castor (Backup Archiver):</strong>{' '}
            <a href={`${BACKUP_ORIGIN}/terms`}>https://backup.castorlabs.app/terms</a>
          </li>
        </ul>

        <h2>2. Disclaimer</h2>
        <p>
          All websites, documentation, and open-source software provided by Castor Labs are offered
          &ldquo;as is&rdquo;, without warranty of any kind, express or implied.
        </p>

        <h2>3. Contact</h2>
        <p>
          For legal or licensing questions, contact Olivier St-Amand at{' '}
          <a href="mailto:olivier@ostamand.com">olivier@ostamand.com</a>.
        </p>
      </div>
    </article>
  );
};
