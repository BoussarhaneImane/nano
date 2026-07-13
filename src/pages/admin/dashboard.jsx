import React, { useState, useEffect } from 'react';
import { 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Users, 
  AlertCircle, 
  Eye, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  DollarSign,
  CheckCircle,
  RefreshCw,
  Plus,
  Activity,
  Zap,
  BarChart3,
  Download,
  Filter,
  Calendar,
  ChevronRight,
  User,
  Settings,
  Globe,
  Bell,
  LogOut,
  CreditCard,
  Shield,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Moon,
  Sun,
  ChevronLeft
} from "lucide-react";
import Cookies from 'js-cookie';
import LoadingSpinner from "../../Common/LoadingSpinner";
import { Auth } from "../../api/Auth";

const recentOrders = [
  {
    id: "#2024001",
    customer: "Jean Martin",
    status: "completed",
    amount: "245.00€",
    date: "2024-01-15",
    items: 3,
    priority: "high"
  },
  {
    id: "#2024002",
    customer: "Marie Dubois",
    status: "pending",
    amount: "189.50€",
    date: "2024-01-15",
    items: 2,
    priority: "medium"
  },
  {
    id: "#2024003",
    customer: "Pierre Lambert",
    status: "processing",
    amount: "356.75€",
    date: "2024-01-14",
    items: 5,
    priority: "high"
  },
  {
    id: "#2024004",
    customer: "Sophie Moreau",
    status: "shipped",
    amount: "127.25€",
    date: "2024-01-14",
    items: 1,
    priority: "low"
  },
  {
    id: "#2024005",
    customer: "Thomas Bernard",
    status: "completed",
    amount: "89.99€",
    date: "2024-01-13",
    items: 2,
    priority: "medium"
  },
];

const lowStockItems = [
  { name: "Casque Audio Sans Fil", stock: 3, threshold: 10, category: "Audio", alert: "critical" },
  { name: "Étui Smartphone Pro", stock: 7, threshold: 15, category: "Accessoires", alert: "warning" },
  { name: "Câble USB-C 2m", stock: 2, threshold: 20, category: "Câbles", alert: "critical" },
  { name: "Protège-Écran Verre Trempé", stock: 5, threshold: 12, category: "Accessoires", alert: "warning" },
  { name: "Batterie Externe 20000mAh", stock: 4, threshold: 8, category: "Énergie", alert: "critical" },
];

// Composant pour les cartes de statistiques
function StatsCard({ title, value, change, icon: Icon, trend, description, loading = false }) {
  const trendColor = trend === "up" ? "text-[#3dff0d]" : "text-red-400";
  const trendBg = trend === "up" ? "bg-[#3dff0d]/10" : "bg-red-400/10";
  const trendIcon = trend === "up" ? 
    <ArrowUpRight className="h-4 w-4" /> : 
    <ArrowDownRight className="h-4 w-4" />;

  return (
    <div className="group relative bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-5 hover:border-[#3dff0d]/30 hover:shadow-[0_0_30px_rgba(61,255,13,0.1)] transition-all duration-300">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#3dff0d]/0 via-[#3dff0d]/5 to-[#3dff0d]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 bg-gray-800/50 rounded-xl border border-gray-700/50">
            <Icon className="h-5 w-5 text-[#3dff0d]" />
          </div>
          <div className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg ${trendBg} border ${trend === "up" ? 'border-[#3dff0d]/20' : 'border-red-400/20'}`}>
            {trendIcon}
            <span className={`text-xs font-semibold ${trendColor}`}>{change}</span>
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-400">{title}</p>
          {loading ? (
            <div className="h-9 flex items-center">
              <LoadingSpinner size="sm" />
            </div>
          ) : (
            <p className="text-2xl font-bold text-gray-100">{value}</p>
          )}
        </div>
        
        {description && (
          <div className="mt-3 pt-3 border-t border-gray-800/50">
            <p className="text-xs text-gray-500">{description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Composant pour les actions rapides
function QuickAction({ icon: Icon, title, description, color = "[#3dff0d]", badge }) {
  return (
    <button className="group relative flex items-center space-x-4 p-4 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-[#3dff0d]/40 hover:bg-gray-800/30 transition-all duration-300 w-full text-left overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#3dff0d]/0 via-[#3dff0d]/5 to-[#3dff0d]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gray-800/50 rounded-lg border border-gray-700/50 group-hover:border-[#3dff0d]/40 group-hover:bg-[#3dff0d]/10 transition-all duration-300">
        <Icon className={`h-5 w-5 text-[#3dff0d] group-hover:scale-110 transition-transform duration-300`} />
      </div>
      
      <div className="relative z-10 flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-gray-100 group-hover:text-[#3dff0d] transition-colors duration-300">
            {title}
          </p>
          {badge && (
            <span className="px-2 py-0.5 text-xs font-medium bg-[#3dff0d]/10 text-[#3dff0d] rounded-full">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mt-1">
          {description}
        </p>
      </div>
      
      <ChevronRight className="relative z-10 h-4 w-4 text-gray-600 group-hover:text-[#3dff0d] transition-colors duration-300 flex-shrink-0" />
    </button>
  );
}

// Composant pour les métriques
function MetricBadge({ value, label, icon: Icon, trend = "neutral" }) {
  const trendColors = {
    positive: "text-[#3dff0d]",
    negative: "text-red-400",
    neutral: "text-gray-400"
  };

  return (
    <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg border border-gray-800/50 hover:border-[#3dff0d]/30 transition-colors duration-300">
      <div className="p-1.5 bg-gray-800/50 rounded">
        <Icon className={`h-4 w-4 ${trendColors[trend]}`} />
      </div>
      <div>
        <p className="text-lg font-bold text-gray-100">{value}</p>
        <p className="text-xs text-gray-400">{label}</p>
      </div>
    </div>
  );
}



// Composant pour le menu utilisateur
function UserMenu({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const menuItems = [
    { icon: User, label: 'Mon profil', action: () => console.log('Profil') },
    { icon: Settings, label: 'Paramètres', action: () => console.log('Paramètres') },
    { icon: CreditCard, label: 'Abonnement', action: () => console.log('Abonnement') },
    { icon: Shield, label: 'Sécurité', action: () => console.log('Sécurité') },
    { icon: Bell, label: 'Notifications', badge: '3', action: () => console.log('Notifications') },
    { icon: HelpCircle, label: 'Aide & Support', action: () => console.log('Aide') },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 p-2 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:border-[#3dff0d]/40 hover:bg-gray-800/70 transition-all duration-300 group"
      >
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border border-gray-700">
            <User className="h-5 w-5 text-[#3dff0d]" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#3dff0d] rounded-full border-2 border-gray-900"></div>
        </div>
        <div className="text-left hidden lg:block">
          <p className="text-sm font-medium text-gray-100 truncate max-w-[120px]">
            {user.name}
          </p>
          <p className="text-xs text-gray-400">Administrateur</p>
        </div>
        <ChevronRight className={`h-3 w-3 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''} hidden lg:block`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl z-50 overflow-hidden">
            {/* En-tête du profil */}
            <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 border-b border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center border-2 border-[#3dff0d]/30">
                    <User className="h-8 w-8 text-[#3dff0d]" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-1.5 bg-[#3dff0d] text-gray-900 rounded-full hover:scale-110 transition-transform duration-300">
                    <Edit2 className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg text-gray-100 truncate">{user.name}</h3>
                  <p className="text-sm text-gray-400 truncate">{user.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="px-2 py-1 text-xs font-medium bg-[#3dff0d]/10 text-[#3dff0d] rounded-full">
                      Super Admin
                    </span>
                    <span className="px-2 py-1 text-xs font-medium bg-gray-800 text-gray-400 rounded-full">
                      {user.role || 'Administrateur'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <p className="text-2xl font-bold text-[#3dff0d]">156</p>
                  <p className="text-xs text-gray-400 mt-1">Commandes</p>
                </div>
                <div className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <p className="text-2xl font-bold text-[#3dff0d]">98%</p>
                  <p className="text-xs text-gray-400 mt-1">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Menu */}
            <div className="p-2 max-h-96 overflow-y-auto">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-gray-800/50 transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-800/30 rounded-lg group-hover:bg-[#3dff0d]/10 transition-colors duration-300">
                      <item.icon className="h-4 w-4 text-gray-400 group-hover:text-[#3dff0d] transition-colors duration-300" />
                    </div>
                    <span className="text-sm font-medium text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                      {item.label}
                    </span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-[#3dff0d]/10 text-[#3dff0d] rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}

              {/* Mode sombre/clair */}
              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-800/50 transition-all duration-200 group">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-800/30 rounded-lg group-hover:bg-[#3dff0d]/10 transition-colors duration-300">
                    {darkMode ? (
                      <Moon className="h-4 w-4 text-gray-400 group-hover:text-[#3dff0d] transition-colors duration-300" />
                    ) : (
                      <Sun className="h-4 w-4 text-gray-400 group-hover:text-[#3dff0d] transition-colors duration-300" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                    {darkMode ? 'Mode sombre' : 'Mode clair'}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDarkMode(!darkMode);
                  }}
                  className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                    darkMode ? 'bg-[#3dff0d]/20' : 'bg-gray-700'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full bg-[#3dff0d] transition-all duration-300 ${
                      darkMode ? 'left-7' : 'left-1'
                    }`}
                  ></div>
                </button>
              </div>
            </div>

            {/* Pied de page */}
            <div className="p-4 border-t border-gray-800">
              <button
                onClick={() => {
                  onLogout();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full p-3 bg-gray-800/50 border border-gray-700/50 hover:border-red-400/40 hover:bg-red-400/10 text-gray-300 hover:text-red-400 rounded-xl transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-medium">Déconnexion</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [user, setUser] = useState({
    name: "Admin",
    email: "admin@example.com",
    role: "Super Administrateur",
    phone: "+33 1 23 45 67 89",
    location: "Paris, France"
  });
  const [loading, setLoading] = useState(true);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [stats, setStats] = useState({
    revenue: "12,345€",
    orders: "156",
    products: "1,234",
    customers: "89"
  });
  const [language, setLanguage] = useState('fr');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const response = await Auth.getProfile();
        
        if (response.data && response.data.data) {
          const userData = response.data.data;
          const fullName = `${userData.prenom || ''} ${userData.name || ''}`.trim() || "Admin";
          
          setUser({
            name: fullName,
            email: userData.email || "admin@example.com",
            role: userData.role || "Super Administrateur",
            phone: userData.phone || "+33 1 23 45 67 89",
            location: userData.location || "Paris, France"
          });
          
          Cookies.set('adminUser', JSON.stringify({
            name: fullName,
            email: userData.email,
            role: userData.role,
            phone: userData.phone,
            location: userData.location
          }), { expires: 1 });
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        const userCookie = Cookies.get("adminUser");
        if (userCookie) {
          try {
            const userData = JSON.parse(userCookie);
            setUser({
              name: userData.name || "Admin",
              email: userData.email || "admin@example.com",
              role: userData.role || "Super Administrateur",
              phone: userData.phone || "+33 1 23 45 67 89",
              location: userData.location || "Paris, France"
            });
          } catch (e) {
            console.error("Error parsing user data:", e);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-[#3dff0d]/10 text-[#3dff0d] border-[#3dff0d]/20";
      case "pending":
        return "bg-yellow-400/10 text-yellow-400 border-yellow-400/20";
      case "processing":
        return "bg-blue-400/10 text-blue-400 border-blue-400/20";
      case "shipped":
        return "bg-purple-400/10 text-purple-400 border-purple-400/20";
      default:
        return "bg-gray-400/10 text-gray-400 border-gray-400/20";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-3 w-3" />;
      case "pending":
        return <Clock className="h-3 w-3" />;
      case "processing":
        return <RefreshCw className="h-3 w-3" />;
      case "shipped":
        return <Package className="h-3 w-3" />;
      default:
        return <AlertCircle className="h-3 w-3" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "border-l-red-500";
      case "medium":
        return "border-l-yellow-500";
      case "low":
        return "border-l-green-500";
      default:
        return "border-l-gray-500";
    }
  };

  const getStockSeverity = (stock, threshold) => {
    const percentage = (stock / threshold) * 100;
    if (percentage <= 20) return "critical";
    if (percentage <= 40) return "warning";
    return "low";
  };

  const handleRefresh = () => {
    setDashboardLoading(true);
    setTimeout(() => {
      setDashboardLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    Cookies.remove('adminUser');
    // Redirection vers la page de connexion
    window.location.href = '/login';
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    // Ici, vous pourriez sauvegarder la préférence de langue
    Cookies.set('preferredLanguage', lang, { expires: 30 });
    console.log(`Langue changée: ${lang}`);
  };

  return (
    <div className="space-y-8 transition-all duration-300 p-4 lg:p-8">
      {/* Header avec barre d'outils supérieure */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-14">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-100">
            Tableau de Bord
          </h1>
          <p className="text-gray-400 text-sm lg:text-base mt-1">
            Aperçu global de votre activité
          </p>
        </div>
        
       </div>

      {/* Section de bienvenue avec profil */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-800 rounded-2xl p-6 lg:p-8 backdrop-blur-sm">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#3dff0d]/5 via-transparent to-transparent opacity-50"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <Activity className="h-5 w-5 text-[#3dff0d]" />
                </div>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-100">
                  Bonjour,{" "}
                  {loading ? (
                    <span className="inline-flex items-center ml-2">
                      <LoadingSpinner size="xs" />
                      <span className="ml-2">Chargement...</span>
                    </span>
                  ) : (
                    <span className="text-[#3dff0d]">{user.name}</span>
                  )}
                </h2>
              </div>
              
              <p className="text-gray-400 text-sm lg:text-base max-w-2xl mb-6">
                Bienvenue sur votre tableau de bord personnalisé. Voici un aperçu complet de votre activité aujourd'hui.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg border border-gray-800/50">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{user.email}</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg border border-gray-800/50">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{user.phone}</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg border border-gray-800/50">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{user.location}</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-64">
              <div className="bg-gray-800/30 border border-gray-800/50 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-100">Statut du compte</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-[#3dff0d]/10 text-[#3dff0d] rounded-full">
                    Actif
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Membres depuis</span>
                    <span className="text-sm text-gray-100">Jan 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Dernière connexion</span>
                    <span className="text-sm text-[#3dff0d]">Aujourd'hui</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Sessions actives</span>
                    <span className="text-sm text-gray-100">1</span>
                  </div>
                </div>
                
                <button className="w-full mt-4 p-2.5 text-center text-sm font-medium bg-gray-800/50 border border-gray-700/50 hover:border-[#3dff0d]/40 hover:bg-[#3dff0d]/10 text-gray-300 hover:text-[#3dff0d] rounded-xl transition-all duration-300">
                  Voir le profil complet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Revenu Total"
          value={stats.revenue}
          change="+12.5%"
          icon={DollarSign}
          trend="up"
          description="Ce mois-ci"
          loading={dashboardLoading}
        />
        <StatsCard
          title="Commandes"
          value={stats.orders}
          change="+8.2%"
          icon={ShoppingCart}
          trend="up"
          description="+12 aujourd'hui"
          loading={dashboardLoading}
        />
        <StatsCard
          title="Produits"
          value={stats.products}
          change="-2.4%"
          icon={Package}
          trend="down"
          description="En stock"
          loading={dashboardLoading}
        />
        <StatsCard
          title="Clients"
          value={stats.customers}
          change="+15.3%"
          icon={Users}
          trend="up"
          description="Actifs ce mois"
          loading={dashboardLoading}
        />
      </div>

      {/* Reste du dashboard (identique à avant) */}
      <div>
        <div className="flex items-center justify-between mb-4 lg:mb-6">
          <h2 className="text-xl font-bold text-gray-100 flex items-center space-x-3">
            <Zap className="h-5 w-5 text-[#3dff0d]" />
            <span>Actions Rapides</span>
          </h2>
          <button className="text-sm text-gray-400 hover:text-[#3dff0d] transition-colors duration-300 flex items-center space-x-1">
            <span>Voir plus</span>
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <QuickAction
            icon={ShoppingCart}
            title="Nouvelle Commande"
            description="Créer une commande manuelle"
            badge="Rapide"
          />
          <QuickAction
            icon={Package}
            title="Ajouter Produit"
            description="Ajouter un nouveau produit"
            badge="Nouveau"
          />
          <QuickAction
            icon={Users}
            title="Ajouter Client"
            description="Créer un nouveau client"
            badge="+7"
          />
          <QuickAction
            icon={BarChart3}
            title="Rapport Détaillé"
            description="Générer un rapport complet"
            badge="PDF"
          />
        </div>
      </div>

      {/* Commandes Récentes et Alertes Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Commandes Récentes */}
        <div className="bg-gray-900/50 backdrop-blur-sm mt-9 border border-gray-800 rounded-2xl overflow-hidden hover:border-[#3dff0d]/30 transition-all duration-300">
          <div className="flex items-center justify-between p-5 lg:p-6 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-800/50 rounded-lg border border-gray-700/50">
                <ShoppingCart className="h-5 w-5 text-[#3dff0d]" />
              </div>
              <div>
                <h2 className="text-lg lg:text-xl font-bold text-gray-100">Commandes Récentes</h2>
                <p className="text-gray-400 text-sm mt-1">5 dernières commandes</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-gray-300 bg-gray-800/50 border border-gray-700/50 hover:border-[#3dff0d]/40 hover:text-[#3dff0d] rounded-xl transition-all duration-300">
              <Eye className="h-4 w-4" />
              <span>Tout voir</span>
            </button>
          </div>
          <div className="p-4 lg:p-6">
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div 
                  key={order.id} 
                  className={`group relative p-4 bg-gray-800/30 rounded-xl border border-gray-800/50 hover:border-[#3dff0d]/30 hover:bg-gray-800/50 transition-all duration-300 border-l-4 ${getPriorityColor(order.priority)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-900/50 rounded-lg border border-gray-800/50">
                        <ShoppingCart className="h-4 w-4 text-[#3dff0d]" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-100">{order.id}</p>
                        <p className="text-sm text-gray-400">{order.customer}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-bold text-lg text-[#3dff0d]">{order.amount}</p>
                        <p className="text-xs text-gray-400">{order.items} article{order.items > 1 ? 's' : ''}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span>{order.status === "completed" ? "Terminé" : 
                                 order.status === "pending" ? "En attente" : 
                                 order.status === "processing" ? "En traitement" : 
                                 "Expédié"}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-gray-800/30 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(order.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                    <button className="text-xs text-gray-400 hover:text-[#3dff0d] transition-colors duration-300 opacity-0 group-hover:opacity-100">
                      Détails →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alertes Stock */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-[#3dff0d]/30 transition-all duration-300">
          <div className="flex items-center justify-between p-5 lg:p-6 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-800/50 rounded-lg border border-gray-700/50">
                <AlertCircle className="h-5 w-5 text-[#3dff0d]" />
              </div>
              <div>
                <h2 className="text-lg lg:text-xl font-bold text-gray-100">Alertes Stock</h2>
                <p className="text-gray-400 text-sm mt-1">Produits à réapprovisionner</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-gray-300 bg-gray-800/50 border border-gray-700/50 hover:border-[#3dff0d]/40 hover:text-[#3dff0d] rounded-xl transition-all duration-300">
              <Package className="h-4 w-4" />
              <span>Gérer Stock</span>
            </button>
          </div>
          
          <div className="p-4 lg:p-6">
            <div className="space-y-3">
              {lowStockItems.map((item) => {
                const severity = getStockSeverity(item.stock, item.threshold);
                const severityColor = severity === "critical" ? 
                  "bg-red-900/20 border-red-800/30 hover:border-red-600/50" : 
                  severity === "warning" ? 
                  "bg-orange-900/20 border-orange-800/30 hover:border-orange-600/50" : 
                  "bg-yellow-900/20 border-yellow-800/30 hover:border-yellow-600/50";
                
                const textColor = severity === "critical" ? "text-red-400" : 
                                severity === "warning" ? "text-orange-400" : 
                                "text-yellow-400";
                
                return (
                  <div 
                    key={item.name} 
                    className={`group p-4 rounded-xl border ${severityColor} transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 ${severity === "critical" ? 'bg-red-900/30' : 
                                            severity === "warning" ? 'bg-orange-900/30' : 
                                            'bg-yellow-900/30'} rounded-lg border ${textColor}/20`}>
                          <Package className={`h-4 w-4 ${textColor}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-100">{item.name}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs px-2 py-1 bg-gray-800/50 text-gray-400 rounded">
                              {item.category}
                            </span>
                            <span className="text-xs text-gray-400">
                              Seuil: {item.threshold}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-lg font-bold ${textColor}`}>
                          {item.stock} unité{item.stock > 1 ? 's' : ''}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          {Math.round((item.stock / item.threshold) * 100)}% du seuil
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>Niveau actuel</span>
                        <span>{item.stock}/{item.threshold}</span>
                      </div>
                      <div className="h-1.5 bg-gray-800/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${textColor}`}
                          style={{ width: `${(item.stock / item.threshold) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Résumé du jour */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#3dff0d]/5 via-transparent to-transparent opacity-30"></div>
        
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-5 bg-gray-800/30 rounded-xl border border-gray-800/50 hover:border-[#3dff0d]/30 transition-all duration-300 group">
              <div className="p-2.5 bg-gray-800/50 rounded-lg border border-gray-700/50 inline-block group-hover:border-[#3dff0d]/40 transition-all duration-300">
                <ShoppingCart className="h-5 w-5 text-[#3dff0d]" />
              </div>
              <p className="text-sm text-gray-400 mt-4 mb-2">Commandes du jour</p>
              <p className="text-3xl font-bold text-[#3dff0d]">12</p>
              <p className="text-sm text-[#3dff0d] mt-2 flex items-center justify-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +2 hier
              </p>
            </div>
            
            <div className="text-center p-5 bg-gray-800/30 rounded-xl border border-gray-800/50 hover:border-[#3dff0d]/30 transition-all duration-300 group">
              <div className="p-2.5 bg-gray-800/50 rounded-lg border border-gray-700/50 inline-block group-hover:border-[#3dff0d]/40 transition-all duration-300">
                <DollarSign className="h-5 w-5 text-[#3dff0d]" />
              </div>
              <p className="text-sm text-gray-400 mt-4 mb-2">Ventes du jour</p>
              <p className="text-3xl font-bold text-[#3dff0d]">1,245€</p>
              <p className="text-sm text-[#3dff0d] mt-2 flex items-center justify-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +18.5% hier
              </p>
            </div>
            
            <div className="text-center p-5 bg-gray-800/30 rounded-xl border border-gray-800/50 hover:border-[#3dff0d]/30 transition-all duration-300 group">
              <div className="p-2.5 bg-gray-800/50 rounded-lg border border-gray-700/50 inline-block group-hover:border-[#3dff0d]/40 transition-all duration-300">
                <Users className="h-5 w-5 text-[#3dff0d]" />
              </div>
              <p className="text-sm text-gray-400 mt-4 mb-2">Nouveaux clients</p>
              <p className="text-3xl font-bold text-[#3dff0d]">7</p>
              <p className="text-sm text-[#3dff0d] mt-2">3 cette semaine</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}