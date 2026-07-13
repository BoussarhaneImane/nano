import React, { useState, useEffect } from 'react';
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { AdminHeader } from "../../components/admin/AdminHeader";

export default function AdminLayout() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState('w-72'); // Largeur par défaut

  useEffect(() => {
    // Mettre à jour la largeur en fonction de l'état de la sidebar
    if (isSidebarOpen) {
      setSidebarWidth('w-72'); // Largeur ouverte
    } else {
      setSidebarWidth('w-20'); // Largeur fermée
    }
  }, [isSidebarOpen]);

  // Afficher un loader pendant la vérification
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3dff0d] mx-auto"></div>
          <p className="mt-4 text-[#3dff0d]">
            Vérification de l'authentification...
          </p>
        </div>
      </div>
    );
  }

  // Rediriger vers le login si non authentifié
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-black flex">
      <AdminSidebar user={user} isOpen={isSidebarOpen} onToggle={toggleSidebar} />
      
      {/* Contenu principal avec marge dynamique */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>
        <AdminHeader user={user} />
        <main className="flex-1 p-6 overflow-auto text-[#3dff0d]">
          {/* Conteneur centré avec largeur maximale */}
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}