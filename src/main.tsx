import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import theme from './theme';
import { FeedbackProvider } from './context/FeedbackContext';

import { MsalProvider } from '@azure/msal-react';
import { pca } from './utils/MsalConfig';
import { AuthProvider } from './utils/AuthContext';

const initMsal = async () => {
  try {
    // 1. Initialize MSAL Browser
    await pca.initialize();

    // 2. Handle any redirect response in the URL (e.g. #code=...)
    const response = await pca.handleRedirectPromise();
    
    if (response) {
      pca.setActiveAccount(response.account);
    } else {
      // 3. Fallback: try to set active account from cache if no redirect
      const accounts = pca.getAllAccounts();
      if (accounts.length > 0) {
        pca.setActiveAccount(accounts[0]);
      }
    }
  } catch (error) {
    console.error("MSAL Initialization Error:", error);
  }

  // 4. Finally, render the application
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <MsalProvider instance={pca}>
        <AuthProvider>
          <ChakraProvider theme={theme}>
            <FeedbackProvider>
              <App />
            </FeedbackProvider>
          </ChakraProvider>
        </AuthProvider>
      </MsalProvider>
    </React.StrictMode>,
  );
};

initMsal();
