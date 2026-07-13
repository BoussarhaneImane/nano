import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, PublicRoute } from "./Routes/RouteGuards";
// Layouts
import AdminLayout from "./pages/admin/AdminLayout";

// Public pages
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/admin/LoginPage";
import RegisterPage from "./pages/admin/RegisterPage";

// Admin pages

import AdminDashboard from "./pages/admin/Dashboard";
import Analytics from "./pages/admin/Analytics";
import StockManager from "./pages/admin/StockManager";
import Manager from "./pages/admin/BillsManager";
import CustomersManager from "./pages/admin/CustomersManager";
import OrdersManager from "./pages/admin/OrdersManager";
import ExportData from "./pages/admin/ExportData";
import WhitelistPage from "./pages/admin/WhitelistPage";
import RolesManagementPage from "./pages/admin/RolesManagementPage";
import UsersManagementPage from "./pages/admin/UsersManagementPage";
import BillsManager from "./pages/admin/BillsManager";


// Créer un fichier séparé pour les composants de route
const AppRoutes = () => (
  <Router>
    <Routes>
      {/* Routes publiques */}
      <Route
        path="/admin/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      
      {/* Pages d'authentification supplémentaires */}
      <Route
        path="/admin/register"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />
      {/* Optionnel : page mot de passe oublié
      <Route
        path="/admin/forgot-password"
        element={
          <PublicRoute>
            <ForgotPasswordPage />
          </PublicRoute>
        }
      />
      */}
      {/* Routes protégées avec layout admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="analytics" element={<Analytics />} />
      
        <Route path="bills" element={<BillsManager />} />
        <Route path="customers" element={<CustomersManager />} />
        <Route path="orders" element={<OrdersManager />} />
        <Route path="export" element={<ExportData />} />
        <Route path="stock" element={<StockManager />} />
        <Route path="whitelist" element={<WhitelistPage />} />
        <Route path="accounts" element={<UsersManagementPage />} />
        <Route path="roles" element={<RolesManagementPage />} />
       {/* <Route path="settings" element={<SettingsPage />} />
        Routes protégées avec layout admin <Route path="profile" element={<UserProfile />} />
        
        {/* Route pour la gestion des utilisateurs 
        <Route path="users" element={<Outlet />}>
          <Route index element={<Navigate to="list" replace />} />
          <Route path="list" element={<UsersListPage />} />
          <Route path="create" element={<CreateUserPage />} />
          <Route path="edit/:id" element={<EditUserPage />} />
        </Route>
        */} 
        {/* Route pour la liste blanche
        <Route path="white-list" element={<Outlet />}>
          <Route index element={<WhiteListPage />} />
          <Route path="add" element={<AddToWhiteListPage />} />
            <Route path="stock" element={<StockManager />} />
        </Route>
         */}
      </Route>

      {/* Redirections intelligentes */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/login" element={<Navigate to="/admin/login" replace />} />
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

      {/* 404 - Route catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;