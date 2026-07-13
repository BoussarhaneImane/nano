import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Shield,
  Users,
  Eye,
  FileText,
  Settings,
  BarChart3,
  ShoppingCart,
  Package,
  Download
} from 'lucide-react';

const RolesManagementPage = () => {
  // Données d'exemple pour les rôles
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Administrateur',
      description: 'Accès complet à toutes les fonctionnalités',
      userCount: 3,
      permissions: {
        dashboard: { view: true, edit: true, delete: true },
        products: { view: true, edit: true, delete: true },
        orders: { view: true, edit: true, delete: true },
        users: { view: true, edit: true, delete: true },
        analytics: { view: true, edit: true, delete: true },
        settings: { view: true, edit: true, delete: true }
      }
    },
    {
      id: 2,
      name: 'Manager',
      description: 'Gestion des produits et commandes',
      userCount: 5,
      permissions: {
        dashboard: { view: true, edit: false, delete: false },
        products: { view: true, edit: true, delete: true },
        orders: { view: true, edit: true, delete: false },
        users: { view: true, edit: false, delete: false },
        analytics: { view: true, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false }
      }
    },
    {
      id: 3,
      name: 'Éditeur',
      description: 'Édition des produits uniquement',
      userCount: 12,
      permissions: {
        dashboard: { view: true, edit: false, delete: false },
        products: { view: true, edit: true, delete: false },
        orders: { view: true, edit: false, delete: false },
        users: { view: false, edit: false, delete: false },
        analytics: { view: true, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false }
      }
    },
    {
      id: 4,
      name: 'Viewer',
      description: 'Consultation seule',
      userCount: 25,
      permissions: {
        dashboard: { view: true, edit: false, delete: false },
        products: { view: true, edit: false, delete: false },
        orders: { view: true, edit: false, delete: false },
        users: { view: false, edit: false, delete: false },
        analytics: { view: true, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false }
      }
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: { view: false, edit: false, delete: false },
      products: { view: false, edit: false, delete: false },
      orders: { view: false, edit: false, delete: false },
      users: { view: false, edit: false, delete: false },
      analytics: { view: false, edit: false, delete: false },
      settings: { view: false, edit: false, delete: false }
    }
  });

  // Permissions disponibles
  const permissionModules = [
    { key: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
    { key: 'products', label: 'Produits', icon: Package },
    { key: 'orders', label: 'Commandes', icon: ShoppingCart },
    { key: 'users', label: 'Utilisateurs', icon: Users },
    { key: 'analytics', label: 'Analytiques', icon: FileText },
    { key: 'settings', label: 'Paramètres', icon: Settings },
  ];

  const permissionActions = [
    { key: 'view', label: 'Voir' },
    { key: 'edit', label: 'Éditer' },
    { key: 'delete', label: 'Supprimer' },
  ];

  // Filtrer les rôles
  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Ajouter un rôle
  const handleAddRole = () => {
    const roleToAdd = {
      ...newRole,
      id: roles.length + 1,
      userCount: 0
    };
    setRoles([...roles, roleToAdd]);
    setNewRole({
      name: '',
      description: '',
      permissions: {
        dashboard: { view: false, edit: false, delete: false },
        products: { view: false, edit: false, delete: false },
        orders: { view: false, edit: false, delete: false },
        users: { view: false, edit: false, delete: false },
        analytics: { view: false, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false }
      }
    });
    setShowAddModal(false);
  };

  // Mettre à jour un rôle
  const handleUpdateRole = () => {
    const updatedRoles = roles.map(role =>
      role.id === editingRole.id ? editingRole : role
    );
    setRoles(updatedRoles);
    setEditingRole(null);
  };

  // Supprimer un rôle
  const handleDeleteRole = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce rôle ?')) {
      setRoles(roles.filter(role => role.id !== id));
    }
  };

  // Toggle permission
  const togglePermission = (role, module, action) => {
    if (editingRole) {
      setEditingRole({
        ...editingRole,
        permissions: {
          ...editingRole.permissions,
          [module]: {
            ...editingRole.permissions[module],
            [action]: !editingRole.permissions[module][action]
          }
        }
      });
    }
  };

  // Sélectionner toutes les permissions d'un module
  const selectAllModulePermissions = (module) => {
    if (editingRole) {
      const allSelected = permissionActions.every(action => 
        editingRole.permissions[module][action]
      );
      
      setEditingRole({
        ...editingRole,
        permissions: {
          ...editingRole.permissions,
          [module]: permissionActions.reduce((acc, action) => ({
            ...acc,
            [action.key]: !allSelected
          }), {})
        }
      });
    }
  };

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#3dff0d] flex items-center">
              <Shield className="h-8 w-8 mr-3 text-[#3dff0d]" />
              Gestion des Rôles
            </h1>
            <p className="text-gray-400 mt-2">
              Configurez les permissions d'accès pour chaque rôle
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2ecc0d] transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nouveau rôle
          </button>
        </div>
      </div>

      {/* Barre d'outils */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 mb-6 shadow-sm">
        <div className="flex items-center justify-between">
          {/* Recherche */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un rôle..."
              className="pl-10 pr-4 py-2 w-full border border-gray-800 rounded-lg bg-black text-[#3dff0d] focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Liste des rôles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredRoles.map((role) => (
          <div key={role.id} className="bg-gray-900 rounded-xl border border-gray-800 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#3dff0d]">{role.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{role.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setEditingRole(role)}
                  className="p-2 text-[#3dff0d] hover:text-[#3dff0d] hover:bg-gray-800 rounded"
                  title="Modifier"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteRole(role.id)}
                  className="p-2 text-red-400 hover:text-red-400 hover:bg-gray-800 rounded"
                  title="Supprimer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Statistique utilisateurs */}
            <div className="mb-4">
              <div className="flex items-center text-sm text-gray-400">
                <Users className="h-4 w-4 mr-2" />
                {role.userCount} utilisateur(s)
              </div>
            </div>

            {/* Permissions résumées */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-400">Permissions principales :</h4>
              {permissionModules.map((module) => {
                const hasPermission = permissionActions.some(action => 
                  role.permissions[module.key]?.[action.key]
                );
                
                if (hasPermission) {
                  const Icon = module.icon;
                  return (
                    <div key={module.key} className="flex items-center text-sm">
                      <Icon className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-gray-400">{module.label}</span>
                      <div className="ml-auto flex items-center space-x-1">
                        {permissionActions.map((action) => (
                          role.permissions[module.key]?.[action.key] && (
                            <span key={action.key} className="text-xs px-1.5 py-0.5 bg-gray-800 text-gray-400 rounded">
                              {action.label.charAt(0)}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            <button
              onClick={() => setEditingRole(role)}
              className="w-full mt-4 px-4 py-2 text-sm border border-gray-800 rounded-lg hover:bg-gray-800 text-[#3dff0d]"
            >
              Voir toutes les permissions
            </button>
          </div>
        ))}
      </div>

      {/* Modal d'ajout/modification */}
      {(showAddModal || editingRole) && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-[#3dff0d]">
                  {editingRole ? 'Modifier le rôle' : 'Créer un nouveau rôle'}
                </h3>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingRole(null);
                  }}
                  className="p-2 hover:bg-gray-800 rounded-lg"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Informations du rôle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Nom du rôle
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-800 rounded-lg bg-black text-[#3dff0d] focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                    value={editingRole?.name || newRole.name}
                    onChange={(e) => editingRole 
                      ? setEditingRole({...editingRole, name: e.target.value})
                      : setNewRole({...newRole, name: e.target.value})
                    }
                    placeholder="Ex: Superviseur"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-800 rounded-lg bg-black text-[#3dff0d] focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                    value={editingRole?.description || newRole.description}
                    onChange={(e) => editingRole
                      ? setEditingRole({...editingRole, description: e.target.value})
                      : setNewRole({...newRole, description: e.target.value})
                    }
                    placeholder="Description du rôle"
                  />
                </div>
              </div>

              {/* Permissions */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-[#3dff0d] mb-4">
                  Permissions
                </h4>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-800">
                    <thead>
                      <tr className="bg-gray-800">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Module
                        </th>
                        {permissionActions.map((action) => (
                          <th key={action.key} className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">
                            {action.label}
                          </th>
                        ))}
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Tout sélectionner
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-gray-900 divide-y divide-gray-800">
                      {permissionModules.map((module) => {
                        const Icon = module.icon;
                        const currentPermissions = editingRole?.permissions?.[module.key] || newRole.permissions[module.key];
                        
                        return (
                          <tr key={module.key} className="hover:bg-gray-800">
                            <td className="px-4 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <Icon className="h-5 w-5 mr-3 text-gray-400" />
                                <div>
                                  <div className="text-sm font-medium text-[#3dff0d]">
                                    {module.label}
                                  </div>
                                </div>
                              </div>
                            </td>
                            
                            {permissionActions.map((action) => (
                              <td key={action.key} className="px-4 py-4 whitespace-nowrap text-center">
                                <div className="flex justify-center">
                                  <input
                                    type="checkbox"
                                    checked={currentPermissions?.[action.key] || false}
                                    onChange={() => togglePermission(editingRole || newRole, module.key, action.key)}
                                    className="h-5 w-5 text-[#3dff0d] rounded focus:ring-[#3dff0d]"
                                  />
                                </div>
                              </td>
                            ))}
                            
                            <td className="px-4 py-4 whitespace-nowrap text-center">
                              <button
                                onClick={() => selectAllModulePermissions(module.key)}
                                className="text-sm text-[#3dff0d] hover:text-[#3dff0d]"
                              >
                                Tout {permissionActions.every(action => currentPermissions?.[action.key]) ? 'désélectionner' : 'sélectionner'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-800">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingRole(null);
                  }}
                  className="px-4 py-2 border border-gray-800 rounded-lg hover:bg-gray-800 text-[#3dff0d]"
                >
                  Annuler
                </button>
                <button
                  onClick={editingRole ? handleUpdateRole : handleAddRole}
                  className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2ecc0d]"
                >
                  {editingRole ? 'Mettre à jour' : 'Créer le rôle'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Légende */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-700 mb-2">Légende des permissions :</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Check className="h-4 w-4 text-green-500 mr-2" />
            <span>Voir : Consultation des éléments</span>
          </div>
          <div className="flex items-center">
            <Edit className="h-4 w-4 text-blue-500 mr-2" />
            <span>Éditer : Modification des éléments</span>
          </div>
          <div className="flex items-center">
            <Trash2 className="h-4 w-4 text-red-500 mr-2" />
            <span>Supprimer : Suppression des éléments</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RolesManagementPage;