import { useState, useEffect, useRef } from "react";
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import {
  Search,
  LogOut,
  X,
  Package,
  ShoppingCart,
  Users as UsersIcon,
  FileText,
  Bell,
  User,
  Settings,
  Globe,
  ChevronDown,
  Moon,
  Sun,
  ChevronRight,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
import LoadingSpinner from "../../Common/LoadingSpinner";
import { Auth } from "../../api/Auth";

// Données de traduction
const translations = {
  fr: {
    search: "Rechercher des commandes, produits, clients...",
    resultsFound: "résultat(s) trouvé(s)",
    pressEscape: "Appuyez sur Échap pour fermer",
    noResults: "Aucun résultat trouvé",
    tryOtherTerms: "Essayez avec d'autres termes de recherche",
    searching: "Recherche en cours...",
    logout: "Déconnexion",
    loggingOut: "Déconnexion...",
    notifications: "Notifications",
    profile: "Profil",
    settings: "Paramètres",
    theme: "Thème",
    darkMode: "Mode sombre",
    lightMode: "Mode clair",
    language: "Langue",
    french: "Français",
    english: "English",
    order: "Commande",
    product: "Produit",
    customer: "Client",
    other: "Autre",
    viewAll: "Voir tout",
    markAllAsRead: "Tout marquer comme lu",
    welcome: "Bienvenue",
    editProfile: "Modifier le profil",
  },
  en: {
    search: "Search orders, products, customers...",
    resultsFound: "result(s) found",
    pressEscape: "Press Escape to close",
    noResults: "No results found",
    tryOtherTerms: "Try with other search terms",
    searching: "Searching...",
    logout: "Logout",
    loggingOut: "Logging out...",
    notifications: "Notifications",
    profile: "Profile",
    settings: "Settings",
    theme: "Theme",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    language: "Language",
    french: "French",
    english: "English",
    order: "Order",
    product: "Product",
    customer: "Customer",
    other: "Other",
    viewAll: "View all",
    markAllAsRead: "Mark all as read",
    welcome: "Welcome",
    editProfile: "Edit profile",
  }
};

// Données de démonstration
const mockDatabase = {
  orders: [
    {
      id: "#2024001",
      customer: "Jean Martin",
      amount: 245.0,
      status: "completed",
      type: "order",
    },
    {
      id: "#2024002",
      customer: "Marie Dubois",
      amount: 189.5,
      status: "pending",
      type: "order",
    },
    {
      id: "#2024003",
      customer: "Pierre Lambert",
      amount: 356.75,
      status: "processing",
      type: "order",
    },
    {
      id: "#2024004",
      customer: "Sophie Moreau",
      amount: 127.25,
      status: "shipped",
      type: "order",
    },
  ],
  products: [
    {
      id: "P001",
      name: "Casque Audio Sans Fil",
      price: 129.99,
      stock: 15,
      type: "product",
    },
    {
      id: "P002",
      name: "Smartphone Pro",
      price: 899.99,
      stock: 8,
      type: "product",
    },
    {
      id: "P003",
      name: "Étui Protecteur",
      price: 24.99,
      stock: 32,
      type: "product",
    },
    {
      id: "P004",
      name: "Câble USB-C",
      price: 19.99,
      stock: 45,
      type: "product",
    },
  ],
  customers: [
    {
      id: "C001",
      name: "Thomas Bernard",
      email: "thomas@email.com",
      orders: 12,
      type: "customer",
    },
    {
      id: "C002",
      name: "Julie Petit",
      email: "julie@email.com",
      orders: 5,
      type: "customer",
    },
    {
      id: "C003",
      name: "Marc Lefebvre",
      email: "marc@email.com",
      orders: 8,
      type: "customer",
    },
    {
      id: "C004",
      name: "Nathalie Roux",
      email: "nathalie@email.com",
      orders: 3,
      type: "customer",
    },
  ],
};

// Notifications mock
const mockNotifications = [
  {
    id: 1,
    title: "Nouvelle commande",
    message: "Commande #2024010 reçue",
    time: "2 min",
    read: false,
    type: "order",
  },
  {
    id: 2,
    title: "Stock faible",
    message: "Smartphone Pro: 3 unités restantes",
    time: "1 heure",
    read: false,
    type: "stock",
  },
  {
    id: 3,
    title: "Paiement reçu",
    message: "Paiement confirmé pour commande #2024008",
    time: "3 heures",
    read: true,
    type: "payment",
  },
  {
    id: 4,
    title: "Nouveau client",
    message: "Sophie Martin s'est inscrite",
    time: "1 jour",
    read: true,
    type: "customer",
  },
];

// Composant pour la sélection de langue
function LanguageSelector({ currentLang, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectorRef = useRef(null);
  
  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen]);

  const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0];

  const handleLanguageSelect = (langCode) => {
    onChange(langCode);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={selectorRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg hover:border-[#3dff0d]/40 hover:bg-gray-800/70 transition-all duration-300"
      >
        <Globe className="h-4 w-4 text-gray-400" />
        <span className="text-sm text-gray-300">{currentLanguage.flag} {currentLanguage.name}</span>
        <ChevronRight className={`h-3 w-3 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="p-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang.code)}
                className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-200 ${
                  currentLang === lang.code
                    ? 'bg-[#3dff0d]/10 text-[#3dff0d] border border-[#3dff0d]/20'
                    : 'hover:bg-gray-800/50 text-gray-300 hover:text-gray-100'
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.name}</span>
                {currentLang === lang.code && (
                  <CheckCircle className="h-4 w-4 ml-auto text-[#3dff0d]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Composant UserMenu
function UserMenu({ onLogout, userName }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen]);

  const handleMenuItemClick = (action) => {
    setIsOpen(false);
    if (action === 'logout') {
      onLogout();
    }
    // Pour les autres actions (profile, settings), vous pouvez ajouter votre navigation ici
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 p-2 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:border-[#3dff0d]/40 hover:bg-gray-800/70 transition-all duration-300 group"
      >
        <div className="h-9 w-9 bg-gradient-to-br from-[#3dff0d] to-[#3dff0d] rounded-lg flex items-center justify-center">
          <User className="h-4 w-4 text-black" />
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="p-3 border-b border-gray-800">
            <p className="text-sm font-medium text-gray-300">{userName}</p>
          </div>
          <div className="p-2">
            <button 
              onClick={() => handleMenuItemClick('profile')}
              className="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-800/50 rounded-lg text-gray-300 hover:text-gray-100 transition-colors"
            >
              <User className="h-4 w-4" />
              <span className="text-sm">Profile</span>
            </button>
            <button 
              onClick={() => handleMenuItemClick('settings')}
              className="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-800/50 rounded-lg text-gray-300 hover:text-gray-100 transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span className="text-sm">Settings</span>
            </button>
            <button
              onClick={() => handleMenuItemClick('logout')}
              className="flex items-center space-x-3 w-full p-3 text-left hover:bg-red-500/10 hover:text-red-400 rounded-lg text-gray-300 transition-colors border-t border-gray-800 mt-2"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [language, setLanguage] = useState("fr");
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState("Admin");
  const [userProfile, setUserProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  
  const searchRef = useRef(null);
  const notificationsRef = useRef(null);
  const navigate = useNavigate();

  const t = translations[language];

  useEffect(() => {
    // Charger la langue depuis les cookies
    const savedLang = Cookies.get('preferredLanguage');
    if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
      setLanguage(savedLang);
    }
  }, []);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoadingProfile(true);
        const response = await Auth.getProfile();
        
        if (response.data && response.data.data) {
          const userData = response.data.data;
          setUserProfile(userData);
          setUserName(`${userData.prenom} ${userData.name}`);
          Cookies.set('adminUser', JSON.stringify({
            name: userData.name,
            prenom: userData.prenom,
            email: userData.email,
            username: userData.username
          }), { expires: 1 });
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        // Fallback sur les cookies si l'API échoue
        const user = Cookies.get("adminUser");
        if (user) {
          try {
            const userData = JSON.parse(user);
            setUserName(userData.name || userData.username || "Admin");
          } catch (e) {
            console.error("Error parsing user data:", e);
          }
        }
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchUserProfile();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      setShowResults(false);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    const query = searchQuery.toLowerCase();
    const results = [];

    mockDatabase.orders.forEach((order) => {
      if (
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.amount.toString().includes(query)
      ) {
        results.push(order);
      }
    });

    mockDatabase.products.forEach((product) => {
      if (
        product.name.toLowerCase().includes(query) ||
        product.id.toLowerCase().includes(query) ||
        product.price.toString().includes(query)
      ) {
        results.push(product);
      }
    });

    mockDatabase.customers.forEach((customer) => {
      if (
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.id.toLowerCase().includes(query)
      ) {
        results.push(customer);
      }
    });

    setSearchResults(results.slice(0, 8));
    setIsSearching(false);
    setShowResults(true);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getIconForType = (type) => {
    switch (type) {
      case "order":
        return <ShoppingCart className="h-4 w-4" />;
      case "product":
        return <Package className="h-4 w-4" />;
      case "customer":
        return <UsersIcon className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case "order":
        return t.order;
      case "product":
        return t.product;
      case "customer":
        return t.customer;
      default:
        return t.other;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-gray-900 text-[#3dff0d]";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-black text-[#3dff0d]";
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowResults(false);
  };

  const handleResultClick = (item) => {
    setSearchQuery("");
    setShowResults(false);
  };

  const handleRefresh = () => {
    setDashboardLoading(true);
    setTimeout(() => {
      setDashboardLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    Cookies.remove('adminToken');
    Cookies.remove('adminUser');
    
    setTimeout(() => {
      window.location.href = '/admin/login';
    }, 500);
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    Cookies.set('preferredLanguage', lang, { expires: 365 });
  };

  // Fonction pour le menu notifications
  const handleNotificationsClick = () => {
    setShowNotifications(!showNotifications);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-b border-gray-900/50 py-3 z-10">
      <div className="flex items-center justify-between w-full px-6">
        {/* Colonne gauche : Nom de l'utilisateur */}
        <div className="flex items-center min-w-[200px] ml-24">
          {loadingProfile ? (
            <div className="flex items-center">
              <LoadingSpinner size="xs" />
              <span className="ml-2 text-[#3dff0d]">Chargement...</span>
            </div>
          ) : (
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-[#3dff0d] font-bold text-sm">
                  {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </span>
              </div>
              <div className="ml-3">
                <h2 className="text-lg font-semibold text-[#3dff0d]">
                  {userName}
                </h2>
                <p className="text-xs text-[#3dff0d] font-medium">
                  {t.welcome}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Colonne centrale : Barre de recherche */}
        <div className="flex-1 max-w-3xl mx-8">
          <div className="relative" ref={searchRef}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#3dff0d]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery && setShowResults(true)}
                placeholder={t.search}
                className="pl-11 pr-11 w-full bg-gray-900 border-2 border-[#3dff0d] rounded-2xl px-5 py-3 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d] transition-all duration-200 shadow-sm placeholder:text-gray-500"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors dark:hover:text-gray-300"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Résultats de recherche */}
            {showResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-[60] max-h-96 overflow-y-auto dark:bg-gray-800 dark:border-gray-700">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {searchResults.length} {t.resultsFound}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {t.pressEscape}
                    </span>
                  </div>
                </div>

                <div className="p-2">
                  {searchResults.map((item, index) => (
                    <button
                      key={`${item.type}-${item.id}-${index}`}
                      onClick={() => handleResultClick(item)}
                      className="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-150 group dark:hover:bg-gray-700"
                    >
                      <div
                        className={`p-2 rounded-lg ${
                          item.type === "order"
                            ? "bg-gray-50 text-gray-600 dark:bg-gray-900/30"
                            : item.type === "product"
                            ? "bg-green-50 text-green-600 dark:bg-green-900/30"
                            : "bg-purple-50 text-purple-600 dark:bg-purple-900/30"
                        }`}
                      >
                        {getIconForType(item.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-medium text-gray-900 truncate dark:text-white">
                            {item.name || item.customer || item.id}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                              item.status
                            )}`}
                          >
                            {getTypeLabel(item.type)}
                          </span>
                        </div>

                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {item.type === "order" && (
                            <>
                              {item.id} • {item.amount}€
                            </>
                          )}
                          {item.type === "product" && (
                            <>
                              {item.id} • {item.price}€ • Stock: {item.stock}
                            </>
                          )}
                          {item.type === "customer" && (
                            <>
                              {item.email} • {item.orders} commandes
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showResults && searchQuery && searchResults.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-[60] p-6 text-center dark:bg-gray-800 dark:border-gray-700">
                {isSearching ? (
                  <div className="py-4">
                    <LoadingSpinner size="sm" />
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {t.searching}
                    </p>
                  </div>
                ) : (
                  <>
                    <Search className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                      {t.noResults}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {t.tryOtherTerms}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Colonne droite : Actions */}
        <div className="flex items-center space-x-3">
          {/* Sélecteur de langue */}
          <div className="hidden lg:block">
            <LanguageSelector 
              currentLang={language} 
              onChange={handleLanguageChange} 
            />
          </div>
          
          {/* Bouton de notification */}
          <div className="relative" ref={notificationsRef}>
            <button 
              onClick={handleNotificationsClick}
              className="relative p-2.5 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:border-[#3dff0d]/40 hover:bg-gray-800/70 transition-all duration-300 group"
            >
              <Bell className="h-5 w-5 text-gray-400 group-hover:text-[#3dff0d] transition-colors duration-300" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-xs text-white rounded-full flex items-center justify-center border-2 border-gray-900">
                3
              </span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="p-4 border-b border-gray-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-100">{t.notifications}</h3>
                    <button className="text-xs text-gray-400 hover:text-gray-200">
                      {t.markAllAsRead}
                    </button>
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {mockNotifications.map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-4 border-b border-gray-800 hover:bg-gray-800/50 transition-colors ${
                        !notification.read ? 'bg-gray-800/30' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          notification.type === 'order' ? 'bg-blue-500/20 text-blue-400' :
                          notification.type === 'stock' ? 'bg-yellow-500/20 text-yellow-400' :
                          notification.type === 'payment' ? 'bg-green-500/20 text-green-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          <Bell className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-100">{notification.title}</p>
                          <p className="text-xs text-gray-400 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-800">
                  <button className="w-full text-center text-sm text-gray-400 hover:text-gray-200 py-2">
                    {t.viewAll}
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Bouton d'actualisation */}
          <button 
            onClick={handleRefresh}
            disabled={dashboardLoading}
            className="p-2.5 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:border-[#3dff0d]/40 hover:bg-gray-800/70 disabled:opacity-50 transition-all duration-300 group"
            title="Actualiser les données"
          >
            <RefreshCw className={`h-5 w-5 text-gray-400 group-hover:text-[#3dff0d] ${dashboardLoading ? 'animate-spin' : ''}`} />
          </button>
          
          {/* Menu utilisateur */}
          <UserMenu onLogout={handleLogout} userName={userName} />
        </div>
      </div>
    </header>
  );
}