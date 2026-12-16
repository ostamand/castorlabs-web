import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BackupBasePathContext, isBackupSubdomain } from './lib/routing';
import { HubLayout } from './pages/hub/HubLayout';
import { HubHomePage } from './pages/hub/HubHomePage';
import { HubPrivacyPage } from './pages/hub/HubPrivacyPage';
import { HubTermsPage } from './pages/hub/HubTermsPage';
import { CastorLayout } from './pages/backup/CastorLayout';
import { CastorHomePage } from './pages/backup/CastorHomePage';
import { CastorInstructionsPage } from './pages/backup/CastorInstructionsPage';
import { CastorFaqPage } from './pages/backup/CastorFaqPage';
import { CastorOmarchyPage } from './pages/backup/CastorOmarchyPage';
import { CastorPrivacyPage } from './pages/backup/CastorPrivacyPage';
import { CastorTermsPage } from './pages/backup/CastorTermsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const BackupSiteRoutes: React.FC<{ basePath: string }> = ({ basePath }) => (
  <BackupBasePathContext.Provider value={basePath}>
    <CastorLayout>
      <Routes>
        <Route path="/" element={<CastorHomePage />} />
        <Route path="/instructions" element={<CastorInstructionsPage />} />
        <Route path="/faq" element={<CastorFaqPage />} />
        <Route path="/omarchy" element={<CastorOmarchyPage />} />
        <Route path="/privacy" element={<CastorPrivacyPage />} />
        <Route path="/terms" element={<CastorTermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CastorLayout>
  </BackupBasePathContext.Provider>
);

export const App: React.FC = () => {
  const backupHost = isBackupSubdomain();

  return (
    <BrowserRouter>
      <ScrollToTop />
      {backupHost ? (
        <BackupSiteRoutes basePath="" />
      ) : (
        <Routes>
          {/* Castor Backup accessible under /backup/* on hub & preview domains */}
          <Route path="/backup/*" element={<BackupSiteRoutes basePath="/backup" />} />

          {/* Castor Labs Studio Hub */}
          <Route
            path="/"
            element={
              <HubLayout>
                <HubHomePage />
              </HubLayout>
            }
          />
          <Route
            path="/privacy"
            element={
              <HubLayout>
                <HubPrivacyPage />
              </HubLayout>
            }
          />
          <Route
            path="/terms"
            element={
              <HubLayout>
                <HubTermsPage />
              </HubLayout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
};

export default App;
