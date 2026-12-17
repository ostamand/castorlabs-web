import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';

export const CastorPrivacyPage: React.FC = () => {
  const p = useBackupPath();

  usePageSEO({
    title: 'Privacy Policy · Castor (Castor Labs)',
    description:
      'Privacy policy for Castor cold-storage archiver. Local-first, zero telemetry, zero analytics. Full disclosure for Google Drive, Google Cloud Storage, and Dropbox OAuth.',
    canonicalUrl: `${BACKUP_ORIGIN}/privacy`,
  });

  return (
    <article className="castor-article">
      <div className="castor-container-narrow">
        <Link
          to={p('/')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--c-text-muted)',
            fontSize: '0.85rem',
            marginBottom: '20px',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <header className="castor-article-header">
          <div className="castor-pill" style={{ marginBottom: '12px' }}>
            <span>Security &amp; Compliance</span>
          </div>
          <h1 className="castor-article-title">Privacy Policy for Castor</h1>
          <p className="castor-article-meta">
            Effective Date: December 16, 2026 · Castor Labs ({BACKUP_ORIGIN.replace('https://', '')})
          </p>
        </header>

        <div className="castor-content">
          <div className="castor-callout" style={{ padding: '24px', marginBottom: '32px' }}>
            <div className="castor-callout-header">
              <Shield size={20} />
              <span>Google API Services User Data Policy Compliance</span>
            </div>
            <p className="castor-callout-text" style={{ fontSize: '0.94rem' }}>
              Castor&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </div>

          <h2>1. Introduction</h2>
          <p>
            Castor (&ldquo;the Software&rdquo;) is an open-source, client-side backup archiver developed and maintained by Castor Labs (&ldquo;we&rdquo;, &ldquo;our&rdquo;). Castor is designed with a strict zero-knowledge, local-first architecture. This Privacy Policy discloses how Castor interacts with your local data, storage providers, and third-party APIs including Google Drive, Google Cloud Storage, and Dropbox.
          </p>

          <h2>2. Information We Do Not Collect (Zero Telemetry)</h2>
          <p>Castor is engineered to respect your absolute privacy:</p>
          <ul>
            <li>
              <strong>No Analytics or Telemetry:</strong> Castor contains zero tracking code, zero analytics SDKs, and sends zero diagnostic telemetry to Castor Labs or any third-party servers.
            </li>
            <li>
              <strong>No Centralized Servers or Proxies:</strong> We do not operate centralized backend servers, user databases, or intermediary upload proxies. All network traffic goes directly from your local machine to your chosen storage provider.
            </li>
            <li>
              <strong>No Data Selling, Sharing, or AI Training:</strong> We never collect, inspect, store, sell, share, or use your personal data, OAuth tokens, repository metadata, or backup contents for advertising or AI/ML model training.
            </li>
          </ul>

          <h2>3. Third-Party Cloud APIs &amp; OAuth Scopes</h2>
          <p>
            When you explicitly configure a cloud backup destination, Castor initiates a direct OAuth 2.0 loopback flow (or uses your explicit service account credentials) straight from your machine to that provider. Castor requests only the minimum permissions necessary:
          </p>

          <h3>A. Google Drive API (<code>https://www.googleapis.com/auth/drive.file</code>)</h3>
          <ul>
            <li>
              <strong>Purpose:</strong> Used solely to create, update, list, read, verify, and delete backup archives inside your designated <code>CastorLodge</code> folder on Google Drive.
            </li>
            <li>
              <strong>Scope of Access:</strong> Under the non-sensitive <code>drive.file</code> scope, Castor can <em>only</em> access files and folders that Castor itself creates. Castor has <strong>zero access</strong> to your existing Google Drive files, personal documents, photos, or spreadsheets.
            </li>
            <li>
              <strong>Client-Side Encryption &amp; Path Obfuscation:</strong> Every archive streamed to Google Drive is encrypted locally on your computer with your personal <code>age</code> public key (X25519) before upload. By default, target names are obfuscated into anonymous HMAC-SHA256 vault paths (e.g. <code>CastorLodge/namespace/vault/a1b2c3d4e5f67890.tar.zst.age</code>), so Google only receives opaque binary ciphertext.
            </li>
          </ul>

          <h3>B. Dropbox API (App Folder · OAuth 2.0 PKCE)</h3>
          <ul>
            <li>
              <strong>Purpose:</strong> Used solely to upload, list, read, verify, and delete encrypted backup archives inside Castor&apos;s sandboxed Dropbox App Folder (<code>/Apps/Castor Archiver/</code>).
            </li>
            <li>
              <strong>Scope of Access:</strong> Castor uses Dropbox&apos;s isolated <strong>App Folder</strong> permission model with OAuth 2.0 PKCE (<code>files.content.write</code>, <code>files.content.read</code>, <code>account_info.read</code>). Castor cannot view or access any other files or folders in your Dropbox account.
            </li>
            <li>
              <strong>Client-Side Encryption:</strong> All data uploaded to Dropbox is encrypted locally with <code>age</code> before leaving your machine.
            </li>
          </ul>

          <h3>C. Google Cloud Storage API (Explicit Service Account)</h3>
          <ul>
            <li>
              <strong>Purpose:</strong> Used solely to upload, verify, restore, and prune encrypted backup archive objects in your user-configured Google Cloud Storage bucket.
            </li>
            <li>
              <strong>Scope of Access:</strong> Access is confined strictly to the bucket and explicit Service Account JSON key file specified in your local <code>config.toml</code>.
            </li>
          </ul>

          <h2>4. Zero-Metadata Cloud Vaults (Target Name Obfuscation)</h2>
          <p>
            To prevent cloud providers from learning which projects or repositories you maintain, Castor enables Target Name Obfuscation by default whenever encryption is active:
          </p>
          <ul>
            <li>
              <strong>Cryptographic Path Keying:</strong> Cloud storage object paths are derived via <code>HMAC-SHA256(salt + ":" + namespace, targetName)[:16]</code> so remote storage hosts only see uniform hexadecimal blobs.
            </li>
            <li>
              <strong>Sealed Manifests:</strong> The human-readable target name, original filesystem path, Git branch, and commit metadata are sealed inside the Age-encrypted sidecar manifest (<code>.meta.json.age</code>).
            </li>
          </ul>

          <h2>5. Storage and Security of Credentials</h2>
          <p>
            OAuth access and refresh tokens are stored exclusively on your local computer with strict POSIX file permissions (<code>0600</code>, readable only by your local user account):
          </p>
          <pre>
            <code>{`~/.config/castor/credentials.json          # Google Drive OAuth tokens
~/.config/castor/dropbox_credentials.json  # Dropbox OAuth tokens`}</code>
          </pre>
          <p>
            Tokens are never transmitted to Castor Labs or any server other than the official OAuth 2.0 token endpoints of Google or Dropbox.
          </p>

          <h2>6. Your Age Encryption Keys</h2>
          <p>
            Castor uses the <code>age</code> encryption standard (X25519) for zero-knowledge privacy. During <code>castor init</code>, Castor saves <strong>only your public key</strong> (<code>age1...</code>) in <code>~/.config/castor/config.toml</code> so automated backups can encrypt without needing your private key.
          </p>
          <p>
            <strong>Castor never writes your private key (<code>AGE-SECRET-KEY-1...</code>) to disk.</strong> Your private key stays strictly under your sovereign custody (for example, in your password manager) and is provided only when decrypting via <code>-k</code>, <code>CASTOR_AGE_KEY</code>, or an interactive prompt. Neither Castor Labs, Google, Dropbox, nor any cloud provider has access to your private key or can decrypt your backups.
          </p>

          <h2>7. Data Retention and Account Revocation</h2>
          <p>You remain in complete control of your data and third-party authorizations at all times:</p>
          <ul>
            <li>
              <strong>Revoking Google Access:</strong> Revoke Castor&apos;s access at any time via{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}
              >
                Google Account Permissions
              </a>
              .
            </li>
            <li>
              <strong>Revoking Dropbox Access:</strong> Disconnect Castor at any time via{' '}
              <a
                href="https://www.dropbox.com/account/connected_apps"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}
              >
                Dropbox Connected Apps
              </a>
              .
            </li>
            <li>
              <strong>Deleting Local Credentials:</strong> Permanently remove stored tokens by deleting <code>~/.config/castor/credentials.json</code> and/or <code>~/.config/castor/dropbox_credentials.json</code>.
            </li>
            <li>
              <strong>Deleting Backups:</strong> Delete archives at any time directly from your cloud provider or with <code>castor remove --purge</code> / <code>castor prune</code>.
            </li>
          </ul>

          <h2>8. Contact Information</h2>
          <p>
            For questions, privacy requests, or security disclosures regarding Castor or this Privacy Policy, please contact:
          </p>
          <ul>
            <li>
              <strong>Organization:</strong> Castor Labs
            </li>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:support@castorlabs.app" style={{ color: 'var(--c-accent)' }}>
                support@castorlabs.app
              </a>
            </li>
            <li>
              <strong>Product Website:</strong>{' '}
              <a href={BACKUP_ORIGIN} style={{ color: 'var(--c-accent)' }}>
                {BACKUP_ORIGIN}
              </a>
            </li>
            <li>
              <strong>Source Repository:</strong>{' '}
              <a
                href="https://github.com/ostamand/castor"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--c-accent)' }}
              >
                https://github.com/ostamand/castor
              </a>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
};
