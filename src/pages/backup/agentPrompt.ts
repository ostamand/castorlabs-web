import { BACKUP_ORIGIN } from '../../lib/routing';

export const AGENT_GUIDE_PATH = '/agent.md';
export const AGENT_GUIDE_URL = `${BACKUP_ORIGIN}${AGENT_GUIDE_PATH}`;
export const AGENT_SETUP_PROMPT = `Set up Castor Backup on this machine using ${AGENT_GUIDE_URL}. Ask me before installing, choosing storage destinations, or adding folders—and never ask me to paste my Age secret key into chat.`;
