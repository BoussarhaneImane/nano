import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Download,
  PieChart,
  FileText,
  Shield,
  ShieldCheck,
  User,
  Key,
  ChevronDown,
  ChevronRight,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowLeftCircle,
  ArrowRightCircle,
} from "lucide-react";

const sidebarItems = [
  { 
    title: "Tableau de Bord", 
    url: "/admin/dashboard", 
    icon: LayoutDashboard,
    badge: null 
  },
  { 
    title: "Patients", 
    url: "/admin/bills", 
    icon: Users,
    badge: "8" 
  },
  { 
    title: "Téléversement Scan", 
    url: "/admin/upload", 
    icon: Download,
    badge: "12" 
  },
  { 
    title: "Analytiques", 
    url: "/admin/analytics", 
    icon: PieChart,
    badge: null 
  },
  { 
    title: "Rapports", 
    url: "/admin/reports", 
    icon: FileText,
    badge: "42" 
  }
];

const adminSections = [
  {
    id: "security",
    title: "Sécurité",
    icon: Shield,
    items: [
      {
        title: "Liste Blanche",
        url: "/admin/whitelist",
        icon: ShieldCheck
      },
      {
        title: "Journal des Accès",
        url: "/admin/access-logs",
        icon: ShieldCheck
      },
      {
        title: "Pare-feu",
        url: "/admin/firewall",
        icon: ShieldCheck
      },
    ]
  },
  {
    id: "users",
    title: "Utilisateurs",
    icon: Users,
    items: [
      {
        title: "Gestion des Comptes",
        url: "/admin/accounts",
        icon: User
      },
      {
        title: "Gestion des Rôles",
        url: "/admin/roles",
        icon: Key
      },
      {
        title: "Permissions",
        url: "/admin/permissions",
        icon: Key
      },
      {
        title: "Groupes",
        url: "/admin/groups",
        icon: Users
      },
    ]
  },
  {
    id: "configuration",
    title: "Configuration",
    icon: Settings,
    items: [
      {
        title: "Paramètres Généraux",
        url: "/admin/settings",
        icon: Settings
      },
      {
        title: "Notifications",
        url: "/admin/notifications",
        icon: Settings
      },
      {
        title: "Intégrations",
        url: "/admin/integrations",
        icon: Settings
      },
      {
        title: "Sauvegarde",
        url: "/admin/backup",
        icon: Settings
      },
    ]
  },
];

export function AdminSidebar({ user, isOpen = true, onToggle }) {
  const [expandedSections, setExpandedSections] = useState({
    security: true,
    users: true,
    configuration: true,
  });
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar on mobile when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobile && isOpen && !e.target.closest('.sidebar-container') && !e.target.closest('.mobile-toggle-button')) {
        onToggle();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobile, isOpen, onToggle]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMobile && isOpen) {
        onToggle();
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMobile, isOpen, onToggle]);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && isMobile && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          onClick={() => onToggle()}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`sidebar-container fixed h-screen z-50 transition-all duration-300 ease-in-out flex flex-col ${
          isOpen 
            ? 'w-72 lg:w-72 translate-x-0' 
            : 'w-20 lg:w-20 lg:translate-x-0 -translate-x-full'
        }`}
      >
        <div className={`flex-1 flex flex-col bg-gray-900 border-r border-gray-800 shadow-2xl overflow-hidden`}>
          {/* Logo and header */}
          <div className={`shrink-0 p-4 border-b border-gray-800 ${isOpen ? 'px-6' : 'px-4'}`}>
            <div className={`flex items-center ${isOpen ? 'justify-between' : 'justify-center'}`}>
              {isOpen ? (
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border border-gray-700 shadow-lg">
                      <span className="text-[#3dff0d] font-bold text-xl">NS</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#3dff0d] rounded-full border-2 border-gray-900 animate-pulse"></div>
                  </div>
                  <div>
                    <h1 className="font-bold text-lg text-gray-100 tracking-tight">Nexus Admin</h1>
                    <p className="text-xs text-gray-400">Panel v2.0</p>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border border-gray-700 shadow-lg">
                    <span className="text-[#3dff0d] font-bold text-xl">NS</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#3dff0d] rounded-full border-2 border-gray-900 animate-pulse"></div>
                  {/* Tooltip */}
                  <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                    Nexus Admin
                  </div>
                </div>
              )}

              {/* Toggle button */}
              {isOpen && !isMobile && (
                <button
                  onClick={onToggle}
                  className="p-2 rounded-lg hover:bg-gray-800 transition-colors group"
                  title="Réduire le menu"
                >
                  <ArrowLeftCircle className="w-7 h-7 bg-gradient-to-br from-[#3dff0d] to-green-400 text-gray-900 rounded-2xl p-1 transition-all duration-300 shadow-lg shadow-[#3dff0d]/20 hover:scale-105" />
                </button>
              )}
            </div>
          </div>

          {/* Expand toggle button (visible when collapsed) */}
          {!isOpen && !isMobile && (
            <div className="shrink-0 p-4 border-b border-gray-800 flex justify-center">
              <button
                onClick={onToggle}
                className="p-2 rounded-lg hover:bg-gray-800 transition-colors group"
                title="Développer le menu"
              >
                <ArrowRightCircle className="w-7 h-7 bg-gradient-to-br from-[#3dff0d] to-green-400 text-gray-900 rounded-2xl p-1 transition-all duration-300 shadow-lg shadow-[#3dff0d]/20 hover:scale-105" />
              </button>
            </div>
          )}

          {/* Quick stats (only visible in expanded mode) */}
          {isOpen && (
            <div className="shrink-0 p-4 border-b border-gray-800">
              <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Status</p>
                    <p className="text-sm font-medium text-gray-100">Système actif</p>
                  </div>
                  <div className="w-2 h-2 bg-[#3dff0d] rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation - SCROLLABLE */}
          <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
            <nav className="p-2">
              {/* Principal Section */}
              <div className="mb-6">
                {isOpen && (
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-3">
                    Principal
                  </h3>
                )}
                <div className={`space-y-1 ${isOpen ? 'px-2' : 'px-2'}`}>
                  {sidebarItems.map((item) => (
                    <NavLink
                      key={item.title}
                      to={item.url}
                      className={({ isActive: active }) =>
                        `flex items-center ${
                          isOpen ? 'justify-between' : 'justify-center'
                        } p-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                          isActive(item.url)
                            ? "bg-gradient-to-r from-[#3dff0d]/10 to-[#3dff0d]/5 border-l-2 border-[#3dff0d]"
                            : "hover:bg-gray-800/50"
                        }`
                      }
                      title={!isOpen ? item.title : undefined}
                    >
                      {/* Active indicator */}
                      {isActive(item.url) && isOpen && (
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-[#3dff0d] rounded-r-full"></div>
                      )}

                      <div className={`flex items-center ${isOpen ? 'space-x-3' : 'justify-center'}`}>
                        <div className={`relative ${isActive(item.url) ? 'text-[#3dff0d]' : 'text-gray-400 group-hover:text-[#3dff0d]'}`}>
                          <item.icon className="h-5 w-5 transition-colors" />
                        </div>
                        {isOpen && (
                          <span className={`text-sm font-medium transition-colors ${
                            isActive(item.url) ? 'text-gray-100' : 'text-gray-300 group-hover:text-gray-100'
                          }`}>
                            {item.title}
                          </span>
                        )}
                      </div>
                      {isOpen && item.badge && (
                        <span className={`px-2 py-1 text-xs rounded-full transition-all duration-200 ${
                          isActive(item.url)
                            ? "bg-[#3dff0d]/20 text-[#3dff0d]"
                            : "bg-gray-800 text-gray-400"
                        }`}>
                          {item.badge}
                        </span>
                      )}
                      
                      {/* Tooltip for collapsed view */}
                      {!isOpen && (
                        <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                          {item.title}
                          {item.badge && (
                            <span className="ml-2 px-1.5 py-0.5 text-xs bg-[#3dff0d]/20 text-[#3dff0d] rounded">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Administration Section with Submenus */}
              {isOpen && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-3">
                    Administration
                  </h3>
                  
                  {adminSections.map((section) => (
                    <div key={section.id} className="mb-2">
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="flex items-center justify-between w-full px-3 py-3 rounded-xl hover:bg-gray-800/50 transition-all duration-200 group"
                      >
                        <div className="flex items-center space-x-3">
                          <section.icon className={`h-5 w-5 transition-colors ${
                            expandedSections[section.id] ? 'text-[#3dff0d]' : 'text-gray-400 group-hover:text-[#3dff0d]'
                          }`} />
                          <span className="text-sm font-medium text-gray-300 group-hover:text-gray-100 transition-colors">
                            {section.title}
                          </span>
                        </div>
                        {expandedSections[section.id] ? (
                          <ChevronDown className="h-4 w-4 text-gray-400 transition-transform duration-200" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400 transition-transform duration-200" />
                        )}
                      </button>
                      
                      {expandedSections[section.id] && (
                        <div className="ml-10 mt-1 space-y-1">
                          {section.items.map((item) => (
                            <NavLink
                              key={item.title}
                              to={item.url}
                              className={({ isActive }) =>
                                `flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                                  isActive
                                    ? "bg-[#3dff0d]/10 text-[#3dff0d]"
                                    : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-100"
                                }`
                              }
                            >
                              <item.icon className="h-4 w-4 mr-3" />
                              <span className="text-sm">{item.title}</span>
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Collapsed View - Admin Icons */}
              {!isOpen && (
                <div className="space-y-1 px-2">
                  <NavLink
                    to="/admin/whitelist"
                    className={({ isActive: active }) =>
                      `flex items-center justify-center p-3 rounded-xl transition-all duration-200 group relative ${
                        isActive("/admin/whitelist")
                          ? "bg-gradient-to-r from-[#3dff0d]/10 to-[#3dff0d]/5"
                          : "hover:bg-gray-800/50"
                      }`
                    }
                    title="Liste Blanche"
                  >
                    <Shield className="h-5 w-5 text-gray-400 group-hover:text-[#3dff0d] transition-colors" />
                    <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                      Liste Blanche
                    </div>
                  </NavLink>
                  <NavLink
                    to="/admin/accounts"
                    className={({ isActive: active }) =>
                      `flex items-center justify-center p-3 rounded-xl transition-all duration-200 group relative ${
                        isActive("/admin/accounts")
                          ? "bg-gradient-to-r from-[#3dff0d]/10 to-[#3dff0d]/5"
                          : "hover:bg-gray-800/50"
                      }`
                    }
                    title="Comptes"
                  >
                    <User className="h-5 w-5 text-gray-400 group-hover:text-[#3dff0d] transition-colors" />
                    <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                      Comptes
                    </div>
                  </NavLink>
                  <NavLink
                    to="/admin/settings"
                    className={({ isActive: active }) =>
                      `flex items-center justify-center p-3 rounded-xl transition-all duration-200 group relative ${
                        isActive("/admin/settings")
                          ? "bg-gradient-to-r from-[#3dff0d]/10 to-[#3dff0d]/5"
                          : "hover:bg-gray-800/50"
                      }`
                    }
                    title="Paramètres"
                  >
                    <Settings className="h-5 w-5 text-gray-400 group-hover:text-[#3dff0d] transition-colors" />
                    <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                      Paramètres
                    </div>
                  </NavLink>
                </div>
              )}
            </nav>
          </div>

          {/* User profile & footer */}
          <div className="shrink-0 p-4 border-t border-gray-800">
            {isOpen ? (
              <div className="space-y-4">
                {/* User profile */}
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800/50 transition-colors cursor-pointer group">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border border-gray-700 flex items-center justify-center">
                      <User className="h-5 w-5 text-[#3dff0d]" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#3dff0d] rounded-full border-2 border-gray-900"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-100 truncate">Admin System</p>
                    <p className="text-xs text-gray-400 truncate">Super Administrateur</p>
                  </div>
                  <button className="p-1.5 rounded-lg hover:bg-gray-800 transition-colors">
                    <LogOut className="h-4 w-4 text-gray-400 hover:text-[#3dff0d] transition-colors" />
                  </button>
                </div>

                {/* Version info */}
                <div className="text-center">
                  <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-gray-800/50 rounded-full">
                    <div className="w-1.5 h-1.5 bg-[#3dff0d] rounded-full animate-pulse"></div>
                    <p className="text-xs text-gray-400">Version 2.0.1</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">© {new Date().getFullYear()} Nexus Systems</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-4">
                {/* User avatar */}
                <div className="relative group">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border border-gray-700 flex items-center justify-center cursor-pointer">
                    <User className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#3dff0d] rounded-full border-2 border-gray-900"></div>
                  {/* Tooltip */}
                  <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                    Admin System
                    <div className="text-xs text-gray-400">Super Admin</div>
                  </div>
                </div>

                {/* Version */}
                <div className="relative group">
                  <div className="w-6 h-6 bg-gray-800/50 rounded-full flex items-center justify-center">
                    <span className="text-xs text-gray-400">v2</span>
                  </div>
                  {/* Tooltip */}
                  <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-gray-100 text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-gray-700 shadow-xl">
                    Version 2.0.1
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile toggle button */}
      <button
        onClick={onToggle}
        className={`mobile-toggle-button lg:hidden fixed z-50 p-3 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen 
            ? 'top-4 left-4 bg-gray-800 border border-gray-700 hover:bg-gray-700' 
            : 'top-4 left-4 bg-[#3dff0d] hover:bg-[#35e600]'
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-gray-300" />
        ) : (
          <Menu className="h-6 w-6 text-gray-900" />
        )}
      </button>

      {/* Main content padding adjustment */}
      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #4b5563 transparent;
        }
      `}</style>
    </>
  );
}