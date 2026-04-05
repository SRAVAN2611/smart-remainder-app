import { createContext, useContext, useEffect, useState } from "react";

import { setAuthToken } from "../services/api";
import authService from "../services/authService";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "smart-reminder-auth";

function parseStoredAuth() {
  if (typeof window === "undefined") {
    return { user: null, token: null };
  }

  try {
    const storedValue = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return storedValue ? JSON.parse(storedValue) : { user: null, token: null };
  } catch (error) {
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function bootstrapAuth() {
      const storedAuth = parseStoredAuth();

      if (!storedAuth?.token) {
        if (mounted) {
          setLoading(false);
        }
        return;
      }

      setToken(storedAuth.token);
      setAuthToken(storedAuth.token);

      try {
        const data = await authService.getCurrentUser();
        if (mounted) {
          setUser(data.user || storedAuth.user || null);
        }
      } catch (_error) {
        setAuthToken(null);
        if (mounted) {
          setUser(null);
          setToken(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    bootstrapAuth();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (token) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user, token }));
      setAuthToken(token);
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      setAuthToken(null);
    }
  }, [loading, token, user]);

  const register = async (payload) => {
    const data = await authService.register(payload);
    setAuthToken(data.access_token);
    setUser(data.user);
    setToken(data.access_token);
    return data;
  };

  const login = async (payload) => {
    const data = await authService.login(payload);
    setAuthToken(data.access_token);
    setUser(data.user);
    setToken(data.access_token);
    return data;
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        register,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
