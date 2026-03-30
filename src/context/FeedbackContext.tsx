import React, { useState, useEffect, ReactNode } from 'react';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { FeedbackEntry } from '../types';
import { fetchSharePointData } from '../utils/SharePointService';
import { FeedbackContext } from './FeedbackContextInstance';

export const FeedbackProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [districtFeedback, setDistrictFeedback] = useState<FeedbackEntry[]>([]);
  const [emailFeedback, setEmailFeedback] = useState<FeedbackEntry[]>([]);
  const [allFeedback, setAllFeedback] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshData = React.useCallback(async () => {
    // Only fetch if we have an active account/session
    if (!isAuthenticated || accounts.length === 0) {
      return;
    }

    try {
      setLoading(true);
      const data = await fetchSharePointData(instance, accounts[0]);
      if (data && data.length > 0) {
        setFeedbackData(data);
        setError(null);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn("Auto-refresh failed:", message);
      if (allFeedback.length === 0) {
        setError("Failed to connect to SharePoint. Please ensure you are logged in.");
      }
    } finally {
      setLoading(false);
    }
  }, [allFeedback.length, isAuthenticated, accounts.length, instance]);

  useEffect(() => {
    // Initial fetch
    if (isAuthenticated) {
      refreshData();
    }
    
    const interval = setInterval(() => {
      if (isAuthenticated) {
        refreshData();
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [refreshData, isAuthenticated]);

  useEffect(() => {
    setAllFeedback([...districtFeedback, ...emailFeedback]);
  }, [districtFeedback, emailFeedback]);

  const setFeedbackData = (newData: FeedbackEntry[]) => {
    const district: FeedbackEntry[] = [];
    const email: FeedbackEntry[] = [];
    
    newData.forEach(item => {
      if (item.id.startsWith('E-')) {
        email.push(item);
      } else {
        district.push(item);
      }
    });

    setDistrictFeedback(district);
    setEmailFeedback(email);
  };

  const getRemark = (id: string, ts: number): string => {
    const key = `rmk_${id.replace(/[^a-zA-Z0-9]/g, '_')}_${ts}`;
    return localStorage.getItem(key) || '';
  };

  const setRemark = (id: string, ts: number, remark: string) => {
    const key = `rmk_${id.replace(/[^a-zA-Z0-9]/g, '_')}_${ts}`;
    if (remark.trim()) {
      localStorage.setItem(key, remark);
    } else {
      localStorage.removeItem(key);
    }
  };

  return (
    <FeedbackContext.Provider 
      value={{ 
        allFeedback, 
        districtFeedback, 
        emailFeedback, 
        loading,
        error,
        setFeedbackData,
        getRemark,
        setRemark
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};

