import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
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

export const App: React.FC = () => (
  <BrowserRouter>
    <ScrollToTop />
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
  </BrowserRouter>
);

export default App;
