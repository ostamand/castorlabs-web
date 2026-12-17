import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';

export const CastorTermsPage: React.FC = () => {
  const p = useBackupPath();

  usePageSEO({
    title: 'Terms of Service · Castor (Castor Labs)',
    description:
      'Terms of service for Castor cold-storage archiver. Licensed under the MIT License. Open source, provided as-is without warranties.',
    canonicalUrl: `${BACKUP_ORIGIN}/terms`,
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
            <span>Legal</span>
          </div>
          <h1 className="castor-article-title">Terms of Service for Castor</h1>
          <p className="castor-article-meta">
            Effective Date: December 16, 2026 · Castor Labs ({BACKUP_ORIGIN.replace('https://', '')}) · Maintained by Olivier St-Amand
          </p>
        </header>

        <div className="castor-content">
          <h2>1. Agreement to Terms</h2>
          <p>
            By downloading, installing, compiling, or using the Castor software (&ldquo;the Software&rdquo;), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not install or use the Software.
          </p>

          <h2>2. License and Permitted Use</h2>
          <p>
            Castor is free and open-source software licensed under the <strong>MIT License</strong>. You are granted full permission to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software in accordance with the terms of the MIT License.
          </p>

          <h2>3. Cryptographic Key Responsibility</h2>
          <p>
            Castor utilizes zero-knowledge encryption powered by <code>age</code> (X25519). Because Castor operates without any centralized servers or key escrow services:
          </p>
          <ul>
            <li>
              You are solely responsible for securely storing and backing up your private Age key (<code>AGE-SECRET-KEY-1...</code>), as Castor never writes your private key to disk.
            </li>
            <li>
              <strong>
                If you lose your private key, your encrypted archives cannot be recovered by Castor Labs, the Developer, Google, Dropbox, or any third party.
              </strong>
            </li>
          </ul>

          <h2>4. Third-Party Storage Accounts &amp; Costs</h2>
          <p>
            When utilizing Google Drive, Dropbox, Google Cloud Storage, or other cloud storage providers with Castor:
          </p>
          <ul>
            <li>
              You are responsible for complying with all applicable Terms of Service of those third-party providers.
            </li>
            <li>
              You are solely responsible for any storage, bandwidth, or API usage fees incurred on your third-party cloud accounts.
            </li>
          </ul>

          <h2>5. Disclaimer of Warranties</h2>
          <p>
            THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT, OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall Castor Labs, the Developer, or contributors be liable for any direct, indirect, incidental, special, consequential, or punitive damages, including without limitation data loss, loss of profits, system failure, or hardware malfunction arising out of the use or inability to use the Software.
          </p>

          <h2>7. Contact</h2>
          <p>
            For any legal or licensing inquiries, contact Olivier St-Amand at{' '}
            <a href="mailto:olivier@ostamand.com" style={{ color: 'var(--c-accent)' }}>
              olivier@ostamand.com
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
};
