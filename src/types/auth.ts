


export interface User {
  id: string;
  name: string;
  email: string;
  role: "QA user" | "Basic user" | string;
  isAuthorized: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAuthorized: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  getAccessToken: () => Promise<string>;
}
