// src/services/api.js
import axios from "axios";
import Cookies from "js-cookie";

// Configuration de l'API
const API_URL =  "http://127.0.0.1:8000/api/v1";

// Création de l'instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // Timeout de 30 secondes
  withCredentials: true,
});

// Intercepteur de requête pour ajouter le token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("adminToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Intercepteur de réponse pour gérer les erreurs
api.interceptors.response.use(
  (response) => {
    // Vous pouvez logger les réponses ici si nécessaire
    return response;
  },
  (error) => {
    console.error("API Error:", error.response?.status, error.message);
    
    // Gestion des erreurs HTTP
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Token expiré ou invalide
          Cookies.remove("adminToken");
          Cookies.remove("adminUser");
          Cookies.remove("adminRole");
          
          // Redirection seulement si on n'est pas déjà sur la page de login
          if (!window.location.pathname.includes("/admin/login")) {
            window.location.href = "/admin/login";
          }
          break;
          
        case 403:
          // Accès interdit
          if (!window.location.pathname.includes("/admin/dashboard")) {
            window.location.href = "/admin/dashboard";
          }
          break;
          
        case 404:
          // Ressource non trouvée
          console.warn("Resource not found:", error.config.url);
          break;
          
        case 500:
          // Erreur serveur
          console.error("Server error:", data.message || "Internal server error");
          break;
          
        default:
          console.error(`HTTP Error ${status}:`, data.message || "Unknown error");
      }
    } else if (error.request) {
      // Pas de réponse du serveur
      console.error("No response received:", error.request);
    } else {
      // Erreur de configuration
      console.error("Request configuration error:", error.message);
    }
    
    return Promise.reject(error);
  }
);

 const handleApiError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    
    {/*  switch (status) {
        return data.message || "Requête invalide. Veuillez vérifier vos données.";
      case 401:
        return "Session expirée. Veuillez vous reconnecter.";
      case 403:
        return "Accès non autorisé. Vous n'avez pas les permissions nécessaires.";
      case 404:
        return "Ressource non trouvée.";
      case 409:
        return data.message || "Conflit de données.";
      case 422:
        return data.message || "Données invalides. Veuillez vérifier les champs.";
      case 429:
        return "Trop de requêtes. Veuillez réessayer plus tard.";
      case 500:
        return "Erreur serveur. Veuillez contacter l'administrateur.";
      case 502:
      case 503:
      case 504:
        return "Service temporairement indisponible. Veuillez réessayer.";
      default:
        return data.message || `Erreur ${status}. Veuillez réessayer.`;
       
    }
         */}
  } else if (error.request) {
    return "Erreur de connexion. Vérifiez votre connexion internet.";
  } else {
    return "Erreur lors de la préparation de la requête.";
  }
};

const cookieHelper = {
  // Définir les cookies d'authentification
  setAuthCookies: (token, user, expiresInDays = 7) => {
    const options = {
      expires: expiresInDays,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
    };
    
    Cookies.set("adminToken", token, options);
    
    if (user) {
      Cookies.set("adminUser", JSON.stringify(user), options);
      if (user.role) {
        Cookies.set("adminRole", user.role, options);
      }
    }
  },

  // Supprimer les cookies d'authentification
  removeAuthCookies: () => {
    const options = { path: '/' };
    Cookies.remove("adminToken", options);
    Cookies.remove("adminUser", options);
    Cookies.remove("adminRole", options);
  },

  // Récupérer le token
  getToken: () => Cookies.get("adminToken"),

  // Récupérer les données utilisateur
  getUser: () => {
    const user = Cookies.get("adminUser");
    try {
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error("Error parsing user cookie:", error);
      return null;
    }
  },

  // Récupérer le rôle
  getRole: () => Cookies.get("adminRole"),

  // Vérifier si l'utilisateur est authentifié
  isAuthenticated: () => {
    const token = Cookies.get("adminToken");
    return !!token;
  },

  // Vérifier le rôle
  hasRole: (requiredRole) => {
    const role = Cookies.get("adminRole");
    return role === requiredRole;
  },

  // Vérifier plusieurs rôles
  hasAnyRole: (requiredRoles) => {
    const role = Cookies.get("adminRole");
    return requiredRoles.includes(role);
  },

  // Déconnexion complète
  clearAll: () => {
    const allCookies = Cookies.get();
    Object.keys(allCookies).forEach(cookieName => {
      if (cookieName.startsWith('admin')) {
        Cookies.remove(cookieName, { path: '/' });
      }
    });
  }
};

// Fonctions API de base (optionnel, pour compatibilité)
// Ces fonctions sont maintenant dans le dossier api/ séparé

// Export de l'instance axios pour les requêtes personnalisées
export default api;

// Export des utilitaires
export { handleApiError, cookieHelper };