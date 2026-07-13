import React, { createContext, useContext, useState, useEffect } from "react";
import api, { cookieHelper, handleApiError } from "../services/api";
import { Auth } from "../api/Auth";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = cookieHelper.getUser();
        
        if (userData && cookieHelper.isAuthenticated()) {
          try {
            await Auth.getProfile(); // Vérifie si le token est valide
            setUser(userData);
          } catch (error) {
            cookieHelper.removeAuthCookies();
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check error:", error);
        cookieHelper.removeAuthCookies();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    setAuthError(null);
    setIsLoading(true);
    
    try {
      const response = await Auth.login({ email, password });
      const { token, user: userData } = response.data;
      
      cookieHelper.setAuthCookies(token, userData);
      setUser(userData);
      
      return { success: true, user: userData };
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage = handleApiError(error) || 
                          error.response?.data?.message || 
                          error.response?.data?.error || 
                          "Erreur de connexion";
      setAuthError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    setAuthError(null);
    setIsLoading(true);
    
    try {
      const response = await Auth.register(userData);
      const { token, user: newUser } = response.data;
      
      cookieHelper.setAuthCookies(token, newUser);
      setUser(newUser);
      
      return { success: true, user: newUser };
    } catch (error) {
      console.error("Register error:", error);
      const errorMessage = handleApiError(error) || 
                          error.response?.data?.message || 
                          error.response?.data?.error || 
                          "Erreur d'inscription";
      setAuthError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await Auth.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      cookieHelper.removeAuthCookies();
      setUser(null);
      setAuthError(null);
      
      window.location.href = "/admin/login";
    }
  };

  const updateUserProfile = async (userData) => {
    setAuthError(null);
    setIsLoading(true);
    
    try {
      const response = await Auth.updateProfile(userData);
      const updatedUser = response.data;
      
      const currentUser = cookieHelper.getUser();
      const newUserData = { ...currentUser, ...updatedUser };
      cookieHelper.setAuthCookies(cookieHelper.getToken(), newUserData);
      setUser(newUserData);
      
      return { success: true, user: newUserData };
    } catch (error) {
      console.error("Update profile error:", error);
      const errorMessage = handleApiError(error) || 
                          error.response?.data?.message || 
                          error.response?.data?.error || 
                          "Erreur de mise à jour";
      setAuthError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    setAuthError(null);
    setIsLoading(true);
    
    try {
      const response = await api.put("/users/change-password", {
        currentPassword,
        newPassword
      });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error("Change password error:", error);
      const errorMessage = handleApiError(error) || 
                          error.response?.data?.message || 
                          "Erreur lors du changement de mot de passe";
      setAuthError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUserProfile = async () => {
    try {
      const response = await Auth.getProfile();
      const updatedUser = response.data;
      
      cookieHelper.setAuthCookies(cookieHelper.getToken(), updatedUser);
      setUser(updatedUser);
      
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error("Refresh profile error:", error);
      return { success: false, error: "Impossible de rafraîchir le profil" };
    }
  };

  const hasRole = (role) => {
    if (!user) return false;
    return user.role === role;
  };

  const hasAnyRole = (roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  const value = {
    user,
    isLoading,
    authError,
    setAuthError,
    login,
    logout,
    register,
    updateUserProfile,
    changePassword,
    refreshUserProfile,
    hasRole,
    hasAnyRole,
    isAuthenticated: cookieHelper.isAuthenticated(),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}