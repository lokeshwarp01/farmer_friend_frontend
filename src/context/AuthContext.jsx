import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

// Fixed API endpoints to match your other components
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";
const API_PREFIX = import.meta.env.VITE_API_PREFIX || "/api/loke";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("ff_token") || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`${API_BASE}${API_PREFIX}/user/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => {
        if (!r.ok) {
          throw new Error(`HTTP error! status: ${r.status}`);
        }
        return r.json();
      })
      .then((data) => {
        if (data.success && data.data) {
          setUser(data.data);
        } else {
          throw new Error(data.message || "Failed to fetch user profile");
        }
      })
      .catch((err) => {
        setError(err.message);
        // Auto-logout on authentication failure
        if (err.message.includes("401") || err.message.includes("403")) {
          logout();
        }
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = (tokenVal, userObj) => {
    if (tokenVal) {
      localStorage.setItem("ff_token", tokenVal);
      setToken(tokenVal);
    }
    if (userObj) setUser(userObj);
    setError(null);
  };

  const logout = () => {
    localStorage.removeItem("ff_token");
    setToken("");
    setUser(null);
    setError(null);
  };

  const authFetch = async (path, opts = {}) => {
    const headers = opts.headers ? { ...opts.headers } : {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const response = await fetch(`${API_BASE}${API_PREFIX}${path}`, {
        ...opts,
        headers,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response;
    } catch (error) {
      // Auto-logout on authentication failure
      if (error.message.includes("401") || error.message.includes("403")) {
        logout();
      }
      throw error;
    }
  };

  const value = {
    user,
    setUser,
    token,
    login,
    logout,
    authFetch,
    loading,
    error,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
