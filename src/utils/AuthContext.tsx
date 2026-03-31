import React, { createContext, useContext, useMemo, useCallback } from "react";
import {
  useMsal,
  useIsAuthenticated,
  useAccount,
} from "@azure/msal-react";
import { InteractionStatus, AccountInfo, IdTokenClaims } from "@azure/msal-browser";
import { loginRequest, apiTokenRequest } from "./MsalConfig";

import type { User, AuthContextType } from "../types/auth";


import { fetchUserRole } from "./SharePointService";

const mapAccountToUser = (account: AccountInfo, role: string, isAuthorized: boolean): User => ({
  id: account.localAccountId,
  name: account.name ?? "Unknown User",
  email: account.username,
  role: role,
  isAuthorized: isAuthorized,
});

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { instance, accounts, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const account = useAccount(accounts[0] || undefined);
  const [role, setRole] = React.useState<string>("Basic user");
  const [isAuthorized, setIsAuthorized] = React.useState<boolean>(false);
  const [isRoleLoading, setIsRoleLoading] = React.useState<boolean>(false);

  const isLoading = inProgress !== InteractionStatus.None || isRoleLoading;

  React.useEffect(() => {
    const checkRole = async () => {
      if (isAuthenticated && account) {
        setIsRoleLoading(true);
        try {
          const roleInfo = await fetchUserRole(instance, account);
          if (roleInfo) {
            setRole(roleInfo.Role);
            setIsAuthorized(true);
            localStorage.setItem('user_role', roleInfo.Role);
          } else {
            setIsAuthorized(false);
            localStorage.removeItem('user_role');
          }
        } catch (error) {
          console.error("Error checking role:", error);
          setIsAuthorized(false);
        } finally {
          setIsRoleLoading(false);
        }
      }
    };
    checkRole();
  }, [isAuthenticated, account, instance]);

  /* ---- derived user ---- */
  const user: User | null = useMemo(() => {
    if (!isAuthenticated || !account) return null;
    return mapAccountToUser(account, role, isAuthorized);
  }, [isAuthenticated, account, role, isAuthorized]);

  /* ---- login ---- */
  const login = useCallback(async () => {
    try {
      await instance.loginRedirect(loginRequest);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  }, [instance]);

  /* ---- logout ---- */
  const logout = useCallback(async () => {
    try {
      localStorage.removeItem('user_role');
      await instance.logoutRedirect({ postLogoutRedirectUri: "/login" });
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  }, [instance]);

  /* ---- acquire token silently (for API calls) ---- */
  const getAccessToken = useCallback(async (): Promise<string> => {
    if (!account) throw new Error("No authenticated account");

    try {
      const response = await instance.acquireTokenSilent({
        ...apiTokenRequest,
        account,
      });
      return response.accessToken;
    } catch {
      // If silent acquisition fails, fall back to popup
      const response = await instance.acquireTokenPopup(apiTokenRequest);
      return response.accessToken;
    }
  }, [instance, account]);

  /* ---- context value ---- */
  const value = useMemo<AuthContextType>(
    () => ({ user, isAuthenticated, isAuthorized, isLoading, login, logout, getAccessToken }),
    [user, isAuthenticated, isAuthorized, isLoading, login, logout, getAccessToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/* ------------------------------------------------------------------ */
/*  Hook                                                               */
/* ------------------------------------------------------------------ */

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
