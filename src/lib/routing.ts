export const BACKUP_ORIGIN = 'https://backup.castorlabs.app';

export function useBackupPath() {
  return (subPath: string): string => (subPath.startsWith('/') ? subPath : `/${subPath}`);
}
