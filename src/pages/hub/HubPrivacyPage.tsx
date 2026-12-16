import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN } from '../../lib/routing';

export const HubPrivacyPage: React.FC = () => {
  usePageSEO({
    title: 'Privacy Policy · Castor Labs',
    description:
      'Privacy Policy for Castor Labs (castorlabs.app). Zero analytics, zero tracking cookies, and independent per-product privacy disclosures.',
    canonicalUrl: 'https://castorlabs.app/privacy',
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

        <h1>Privacy Policy — Castor Labs</h1>
        <p className="hub-legal-meta">
          Effective Date: December 16, 2026 · Operated by Olivier St-Amand (castorlabs.app)
        </p>

        <h2>1. Zero Website Tracking</h2>
        <p>
          The Castor Labs website (<code>castorlabs.app</code> and its static product subdomains)
          does not set advertising cookies, does not run third-party analytics trackers, and does not
          collect or sell personal visitor profiles.
        </p>

        <h2>2. Product-Specific Privacy Policies</h2>
        <p>
          Each software product published by Castor Labs maintains its own dedicated Privacy Policy
          detailing the exact APIs, permissions, and local storage behavior for that application:
        </p>
        <ul>
          <li>
            <strong>Castor (Backup Archiver):</strong>{' '}
            <a href={`${BACKUP_ORIGIN}/privacy`}>https://backup.castorlabs.app/privacy</a> —
            includes Google API Services User Data Policy (Limited Use) compliance, Google Drive
            <code>drive.file</code>, Google Cloud Storage, and Dropbox App Folder disclosures.
          </li>
        </ul>

        <h2>3. Infrastructure</h2>
        <p>
          Our static documentation sites are served through Cloudflare&apos;s global edge network.
          Standard network-level security logs (such as IP addresses for DDoS mitigation) may be
          processed transiently by Cloudflare in accordance with Cloudflare&apos;s Privacy Policy.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions or security inquiries can be sent to{' '}
          <a href="mailto:olivier@ostamand.com">olivier@ostamand.com</a>.
        </p>
      </div>
    </article>
  );
};
