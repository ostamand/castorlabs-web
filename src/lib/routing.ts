import { createContext, useContext } from 'react';

export const HUB_ORIGIN = 'https://castorlabs.app';
export const BACKUP_ORIGIN = 'https://backup.castorlabs.app';

export function isBackupSubdomain(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  if (host === 'backup.castorlabs.app' || host.startsWith('backup.')) {
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('site') === 'backup';
}

export const BackupBasePathContext = createContext<string>('');

export function useBackupPath() {
  const basePath = useContext(BackupBasePathContext);
  return (subPath: string): string => {
    const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
    if (!basePath) return clean;
    return clean === '/' ? basePath : `${basePath}${clean}`;
  };
}
