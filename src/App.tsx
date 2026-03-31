import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Center, Spinner, Box, Text, Button } from '@chakra-ui/react';

import AppLayout from './components/Layout/AppLayout';
import Dashboard from './pages/Dashboard';
import DistrictFeedback from './pages/DistrictFeedback';
import EmailHelpdesk from './pages/EmailHelpdesk';
import ByDistrict from './pages/ByDistrict';
import Complaints from './pages/Complaints';
import MonthlyReport from './pages/MonthlyReport';
import SignIn from './pages/SignIn';
import { useAuth } from './utils/AuthContext';

/* ------------------------------------------------------------------ */
/*  Guards                                                             */
/* ------------------------------------------------------------------ */

/**
 * RootGuard: Handles protected layout.
 * If logged out, redirects to /login.
 * If logged in but not authorized, shows permission error and auto-logs out.
 */
const RootGuard = () => {
  const { isLoading, isAuthenticated, isAuthorized, logout } = useAuth();
  
  // Detect if we are in an MSAL popup window
  const isPopup = typeof window !== 'undefined' && !!window.opener && window.opener !== window;

  useEffect(() => {
    if (isAuthenticated && !isAuthorized && !isLoading && !isPopup) {
      const timer = setTimeout(() => {
        logout();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isAuthorized, isLoading, isPopup, logout]);

  if (isLoading || isPopup) {
    return (
      <Center minH="100vh" bg="#0D1F4C">
        <Spinner size="lg" color="white" thickness="3px" />
      </Center>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAuthorized) {
    return (
      <Center minH="100vh" bg="#0D1F4C" p={4} textAlign="center" flexDirection="column">
        <Box color="white" maxW="lg">
          <Text fontSize="24px" fontWeight="700" mb={4}>
            Unauthorized Access
          </Text>
          <Text fontSize="16px" mb={6}>
            You don't have permission to use this app. You will be redirected to the login screen in 3 seconds.
          </Text>
          <Spinner size="md" color="whiteAlpha.600" mb={4} />
          <Button 
            colorScheme="whiteAlpha" 
            variant="outline" 
            onClick={() => logout()}
          >
            Logout Now
          </Button>
        </Box>
      </Center>
    );
  }

  return <AppLayout />;
};

/**
 * SignInGuard: Handles login page.
 * If already logged in, redirects to dashboard.
 */
const SignInGuard = () => {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <Center minH="100vh" bg="#0D1F4C">
        <Spinner size="lg" color="white" thickness="3px" />
      </Center>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <SignIn />;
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
