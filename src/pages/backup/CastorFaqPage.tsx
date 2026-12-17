import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { usePageSEO } from '../../hooks/usePageSEO';
import { BACKUP_ORIGIN, useBackupPath } from '../../lib/routing';

interface FaqItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

interface FaqGroup {
  category: string;
  items: FaqItem[];
}

export const CastorFaqPage: React.FC = () => {
  const p = useBackupPath();
  const [openId, setOpenId] = useState<string | null>('zero-disk');

  const faqGroups: FaqGroup[] = useMemo(
    () => [
      {
        category: 'Architecture & Performance',
        items: [
          {
            id: 'zero-disk',
            question: 'How does Castor achieve zero-disk streaming?',
            answer: (
              <div>
                <p>
                  Traditional backup tools write full uncompressed tarballs or intermediate bundle files to your local drive before encrypting and uploading them. This wears down SSD storage and requires twice the free disk space.
                </p>
                <p>
                  Castor connects UNIX pipes directly in RAM: <code>tar → zstd → age.Encrypt → MultiDestinationWriter</code>. Bytes are compressed and encrypted as they are read from disk and immediately streamed over the network without temporary disk staging.
                </p>
              </div>
            ),
          },
          {
            id: 'diff-tools',
            question: 'How does Castor differ from Borg, Restic, or Rclone?',
            answer: (
              <div>
                <p>
                  General-purpose backup and sync tools were designed for whole-disk system administration or generic folder syncing, not modern developer workflows:
                </p>
                <ul>
                  <li>
                    <strong>Zero-junk developer defaults:</strong> Castor automatically ignores disposable build artifacts like <code>node_modules/</code>, Rust <code>target/</code>, and Python <code>.venv/</code> out of the box, so backups take seconds.
                  </li>
                  <li>
                    <strong>100% Git fidelity:</strong> Castor packages clean Git bundles (<code>.castor/repo.bundle</code>) capturing all commits, local branches, active stashes (<code>refs/stash</code>), plus uncommitted working tree edits.
                  </li>
                  <li>
                    <strong>Zero staging disk:</strong> Streams directly in RAM without maintaining multi-gigabyte chunk caches on your local SSD.
                  </li>
                  <li>
                    <strong>Self-contained portability:</strong> Every archive is a standalone, POSIX-standard archive (<code>.tar.zst.age</code>) decryptable anywhere with standard Unix tools. No monolithic database locks or corruption risks.
                  </li>
                  <li>
                    <strong>Native multi-cloud fan-out:</strong> Streams concurrently to Google Drive, Google Cloud Storage, Dropbox, and local NAS in parallel.
                  </li>
                </ul>
              </div>
            ),
          },
          {
            id: 'daemon',
            question: 'Does Castor run an always-on background daemon?',
            answer: (
              <div>
                <p>
                  <strong>No.</strong> Castor has zero background services or daemons, consuming 0 MB RAM when idle.
                </p>
                <p>
                  On Linux, Castor integrates directly with native <code>systemd</code> user timers (<code>castor schedule enable</code>), which wake up on schedule, execute <code>castor push</code>, and exit cleanly upon completion.
                </p>
              </div>
            ),
          },
          {
            id: 'permissions',
            question: 'Can I run Castor without root or sudo privileges?',
            answer: (
              <p>
                <strong>Yes.</strong> Castor requires zero elevated permissions. It installs into <code>~/.local/bin/castor</code>, stores configuration in <code>~/.config/castor/</code>, and uses user-space systemd timers.
              </p>
            ),
          },
        ],
      },
      {
        category: 'Security & Cloud Storage',
        items: [
          {
            id: 'cloud-privacy',
            question: 'Can Google or my cloud storage provider read my backup files?',
            answer: (
              <div>
                <p>
                  <strong>No.</strong> Everything is encrypted locally on your machine using modern <code>age</code> encryption (X25519 public key cryptography and ChaCha20-Poly1305) before a single byte leaves your computer.
                </p>
                <p>
                  Cloud providers only receive opaque binary ciphertext. They cannot see file names, directory structures, or file contents. Castor stores only your public key in <code>~/.config/castor/config.toml</code> and never writes your secret key to disk.
                </p>
              </div>
            ),
          },
          {
            id: 'obfuscation',
            question: 'Can cloud storage providers see my project names or folder structures?',
            answer: (
              <div>
                <p>
                  <strong>No.</strong> When encryption is enabled, Castor activates <strong>Target Name Obfuscation</strong> by default.
                </p>
                <p>
                  Remote archives and sidecar manifests are stored under an anonymous vault directory (<code>namespace/vault/&lt;hash&gt;</code>) where the hash is computed deterministically using HMAC-SHA256 keyed to your Age public key and namespace.
                </p>
                <p>
                  Cloud providers only see uniform hexadecimal blobs. They cannot see or infer what repositories you maintain, your project names, or directory hierarchies. The human-readable target name is stored exclusively inside the Age-encrypted metadata sidecar.
                </p>
              </div>
            ),
          },
          {
            id: 'drive-scope',
            question: "Why does Castor request the Google Drive 'drive.file' scope?",
            answer: (
              <p>
                Castor adheres strictly to Google's principle of least privilege. The <code>drive.file</code> scope grants access <em>only to files and folders that Castor itself creates</em> (inside the <code>CastorLodge</code> directory). Castor has zero technical ability to view, modify, or list your personal documents, photos, or existing Google Drive files.
              </p>
            ),
          },
          {
            id: 'multi-destination',
            question: 'Can I stream to multiple cloud destinations simultaneously?',
            answer: (
              <div>
                <p>
                  <strong>Yes.</strong> Castor's <code>MultiDestinationWriter</code> fans out your encrypted stream to Google Drive, GCS buckets, Dropbox, and local NAS mounts concurrently in a single pass. If one destination encounters a temporary network hiccup, other destinations continue unaffected.
                </p>
                <p>
                  This allows you to reuse idle storage from Google One or Google Workspace plans while simultaneously archiving cold backups to Google Cloud Storage (Coldline or Archive tiers) for pennies a month.
                </p>
              </div>
            ),
          },
        ],
      },
      {
        category: 'Git & Disaster Recovery',
        items: [
          {
            id: 'git-stash',
            question: 'How does Git target backup preserve uncommitted changes and active stashes?',
            answer: (
              <p>
                When backing up a Git target, Castor generates a complete Git bundle (<code>git bundle create</code>) capturing all commits, branch heads, tags, and <code>refs/stash</code>. It then captures any uncommitted modified, added, or deleted files in the active working tree. When restored, your repository returns in the exact state it was left in, including active stashes and uncommitted edits.
              </p>
            ),
          },
          {
            id: 'restore-lost-computer',
            question: 'How do I restore my files if my computer is destroyed or lost?',
            answer: (
              <div>
                <p>
                  Your sovereign <code>age</code> private key (<code>AGE-SECRET-KEY-1...</code>) is the only secret required to decrypt your archives. Castor never saves this key to disk, so store a copy safely in a password manager (1Password, Bitwarden, etc.).
                </p>
                <p>
                  On a new machine, install Castor and run <code>castor init --connect</code> to link your cloud storage, discover your existing namespace, and import your encrypted vault config (obfuscation salt and target list) in one step. Then restore any project interactively with <code>castor pull</code>:
                </p>
                <p>
                  <code>castor init --connect</code>
                </p>
                <p>
                  <code>castor pull &lt;target&gt; --to ~/Restored</code>
                </p>
                <p>
                  Even without Castor installed, you can decrypt any archive using standard command line tools (or our standalone <code>restore.sh</code> script):
                </p>
                <p>
                  <code>age -d -i keys.txt archive.tar.zst.age | tar -I zstd -x</code>
                </p>
              </div>
            ),
          },
          {
            id: 'connect-new-machine',
            question: 'How do I connect a fresh machine to an existing backup store?',
            answer: (
              <div>
                <p>
                  Run <code>castor init --connect</code> (or choose <strong>Connect to an existing backup store</strong> in <code>castor init</code>). Select your cloud provider or NAS, authenticate, and provide your Age secret key (<code>AGE-SECRET-KEY-1...</code>).
                </p>
                <p>
                  Castor discovers your existing namespaces, decrypts your vault config snapshot (<code>_castor.config.toml.age</code>) in memory, and imports your obfuscation salt, exclude rules, and targets while saving <em>only</em> your public key to local <code>config.toml</code>. You can also sync config manually anytime with <code>castor config push</code> and <code>castor config pull</code>, or reveal obfuscated vault names without importing config using <code>castor ls --decrypt</code>.
                </p>
              </div>
            ),
          },
          {
            id: 'cat-file',
            question: 'Can I inspect or extract a single file without downloading the entire archive?',
            answer: (
              <div>
                <p>
                  <strong>Yes.</strong> You do not need to download multi-gigabyte archives just to retrieve a single file. Running:
                </p>
                <p>
                  <code>castor cat &lt;target&gt; &lt;path/to/file&gt;</code>
                </p>
                <p>
                  connects directly to the remote stream, decrypts the header in RAM, locates the tar entry, and streams the file directly to stdout or a designated destination in fractions of a second.
                </p>
              </div>
            ),
          },
        ],
      },
    ],
    []
  );

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const allItems = useMemo(() => faqGroups.flatMap((g) => g.items), [faqGroups]);

  const faqJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: allItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: typeof item.answer === 'string' ? item.answer : item.question,
        },
      })),
    }),
    [allItems]
  );

  usePageSEO({
    title: 'Frequently Asked Questions · Castor',
    description:
      'Frequently asked questions about Castor architecture, zero-disk streaming, Age encryption, Git bundle fidelity, and disaster recovery.',
    canonicalUrl: `${BACKUP_ORIGIN}/faq`,
    jsonLd: faqJsonLd,
  });

  return (
    <article className="castor-faq-page">
      <div className="castor-faq-container">
        <Link
          to={p('/')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--c-text-muted)',
            fontSize: '0.85rem',
            marginBottom: '24px',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <header style={{ marginBottom: '32px' }}>
          <h1 className="castor-article-title" style={{ marginBottom: '10px' }}>
            Frequently Asked Questions
          </h1>
          <p className="castor-article-meta" style={{ margin: 0 }}>
            Answers to common questions regarding Castor's architecture, security, and recovery.
          </p>
        </header>

        {faqGroups.map((group) => (
          <section key={group.category} className="castor-faq-group">
            <h2 className="castor-faq-group-title">{group.category}</h2>
            <div className="castor-faq-list">
              {group.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="castor-faq-item">
                    <button
                      type="button"
                      className={`castor-faq-trigger ${isOpen ? 'is-open' : ''}`}
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <div className="castor-faq-toggle-icon">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>
                    {isOpen && <div className="castor-faq-answer">{item.answer}</div>}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="castor-faq-footer">
          <p>
            Have more questions? Read the{' '}
            <Link to={p('/instructions')}>Setup Instructions</Link> or visit{' '}
            <a
              href="https://github.com/ostamand/castor"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
};

