import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { Center, Spinner } from '@chakra-ui/react';

import AppLayout from './components/Layout/AppLayout';
import Dashboard from './pages/Dashboard';
import DistrictFeedback from './pages/DistrictFeedback';
import EmailHelpdesk from './pages/EmailHelpdesk';
import ByDistrict from './pages/ByDistrict';
import Complaints from './pages/Complaints';
import MonthlyReport from './pages/MonthlyReport';
import SignIn from './pages/SignIn';

/* ------------------------------------------------------------------ */
/*  Guards                                                             */
/* ------------------------------------------------------------------ */

/**
 * RootGuard: Handles protected layout.
 * If logged out, redirects to /login.
 */
const RootGuard = () => {
  const { inProgress } = useMsal();
  
  // Detect if we are in an MSAL popup window
  const isPopup = typeof window !== 'undefined' && !!window.opener && window.opener !== window;

  if (inProgress !== InteractionStatus.None || isPopup) {
    return (
      <Center minH="100vh" bg="#0D1F4C">
        <Spinner size="lg" color="white" thickness="3px" />
      </Center>
    );
  }

  return (
    <>
      <AuthenticatedTemplate>
        <AppLayout />
      </AuthenticatedTemplate>
      <UnauthenticatedTemplate>
        <Navigate to="/login" replace />
      </UnauthenticatedTemplate>
    </>
  );
};

/**
 * SignInGuard: Handles login page.
 * If already logged in, redirects to dashboard.
 */
const SignInGuard = () => {
  const { inProgress } = useMsal();

  if (inProgress !== InteractionStatus.None) {
    return (
      <Center minH="100vh" bg="#0D1F4C">
        <Spinner size="lg" color="white" thickness="3px" />
      </Center>
    );
  }

  return (
    <>
      <UnauthenticatedTemplate>
        <SignIn />
      </UnauthenticatedTemplate>
      <AuthenticatedTemplate>
        <Navigate to="/dashboard" replace />
      </AuthenticatedTemplate>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  App Component                                                      */
/* ------------------------------------------------------------------ */

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Protected Area */}
        <Route path="/" element={<RootGuard />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="district" element={<DistrictFeedback />} />
          <Route path="email" element={<EmailHelpdesk />} />
          <Route path="by-district" element={<ByDistrict />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="monthly" element={<MonthlyReport />} />

        </Route>

        {/* Public Area */}
        <Route path="/login" element={<SignInGuard />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
