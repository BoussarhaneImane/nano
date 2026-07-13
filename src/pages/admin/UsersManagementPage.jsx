import React, { useState } from 'react';
import {
  Search,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  User,
  Mail,
  Calendar,
  Shield,
  Eye,
  Key,
  Bell
} from 'lucide-react';

const UsersManagementPage = () => {
  // Données d'exemple pour les utilisateurs
  const [users, setUsers] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@company.com', 
      role: 'Administrateur', 
      status: 'active', 
      lastLogin: '2024-01-25 14:30',
      created: '2024-01-01'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@company.com', 
      role: 'Manager', 
      status: 'active', 
      lastLogin: '2024-01-24 09:15',
      created: '2024-01-05'
    },
    { 
      id: 3, 
      name: 'Robert Johnson', 
      email: 'robert@company.com', 
      role: 'Éditeur', 
      status: 'failed', 
      lastLogin: '2024-01-20 16:45',
      created: '2024-01-10'
    },
    { 
      id: 4, 
      name: 'Sarah Wilson', 
      email: 'sarah@company.com', 
      role: 'Viewer', 
      status: 'active', 
      lastLogin: '2024-01-25 11:20',
      created: '2024-01-15'
    },
    { 
      id: 5, 
      name: 'Michael Brown', 
      email: 'michael@company.com', 
      role: 'Manager', 
      status: 'failed', 
      lastLogin: '2024-01-18 13:10',
      created: '2024-01-20'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [activeActions, setActiveActions] = useState(null);

  // Filtrer les utilisateurs
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    
    return matchesSearch && matchesStatus && matchesRole;
  });

  // Badge de statut
  const getStatusBadge = (status) => {
    if (status === 'active') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-400">
          <CheckCircle className="h-3 w-3 mr-1" />
          Actif
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-900 text-red-400">
        <XCircle className="h-3 w-3 mr-1" />
        Échec
      </span>
    );
  };

  // Badge de rôle
  const getRoleBadge = (role) => {
    const roleColors = {
      'Administrateur': 'bg-purple-900 text-purple-400',
      'Manager': 'bg-[#3dff0d] text-black',
      'Éditeur': 'bg-green-900 text-green-400',
      'Viewer': 'bg-gray-800 text-gray-400',
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColors[role] || 'bg-gray-100 text-gray-800'}`}>
        {role}
      </span>
    );
  };

  // Actions rapides
  const quickActions = [
    { label: 'Réinitialiser mot de passe', icon: Key, action: (userId) => console.log('Reset password:', userId) },
    { label: 'Voir activité', icon: Eye, action: (userId) => console.log('View activity:', userId) },
    { label: 'Modifier permissions', icon: Shield, action: (userId) => console.log('Edit permissions:', userId) },
    { label: 'Envoyer notification', icon: Bell, action: (userId) => console.log('Send notification:', userId) },
  ];

  // Toggle actions menu
  const toggleActions = (userId) => {
    setActiveActions(activeActions === userId ? null : userId);
  };

  return (
    <div className="p-6 bg-black min-h-screen">
      {/* En-tête */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#3dff0d] flex items-center">
              <User className="h-8 w-8 mr-3 text-[#3dff0d]" />
              Gestion des Utilisateurs
            </h1>
            <p className="text-gray-400 mt-2">
              Gérez les comptes utilisateurs et leurs autorisations
            </p>
          </div>
          <button className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2ecc0d] transition-colors">
            + Nouvel utilisateur
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total utilisateurs</p>
              <p className="text-2xl font-bold text-[#3dff0d]">{users.length}</p>
            </div>
            <User className="h-8 w-8 text-[#3dff0d]" />
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Actifs</p>
              <p className="text-2xl font-bold text-green-400">
                {users.filter(u => u.status === 'active').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">En échec</p>
              <p className="text-2xl font-bold text-red-400">
                {users.filter(u => u.status === 'failed').length}
              </p>
            </div>
            <XCircle className="h-8 w-8 text-red-400" />
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Connectés aujourd'hui</p>
              <p className="text-2xl font-bold text-[#3dff0d]">3</p>
            </div>
            <Calendar className="h-8 w-8 text-[#3dff0d]" />
          </div>
        </div>
      </div>

      {/* Barre d'outils */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          {/* Recherche */}
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
              className="pl-10 pr-4 py-2 w-full border border-gray-800 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filtres */}
          <div className="flex items-center space-x-4">
            <select
              className="px-4 py-2 border border-gray-800 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="failed">Échec</option>
            </select>

            <select
              className="px-4 py-2 border border-gray-800 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="all">Tous les rôles</option>
              <option value="Administrateur">Administrateur</option>
              <option value="Manager">Manager</option>
              <option value="Éditeur">Éditeur</option>
              <option value="Viewer">Viewer</option>
            </select>

            <button className="flex items-center px-4 py-2 border border-gray-800 rounded-lg hover:bg-gray-800 text-[#3dff0d]">
              <Filter className="h-4 w-4 mr-2" />
              Plus de filtres
            </button>
          </div>
        </div>
      </div>

      {/* Liste des utilisateurs */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-800">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dernière connexion
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-900 divide-y divide-gray-800">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-800">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-[#3dff0d] to-gray-800 rounded-full flex items-center justify-center text-black font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-[#3dff0d]">{user.name}</div>
                        <div className="text-sm text-gray-400 flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {user.lastLogin}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium relative">
                    <div className="flex items-center space-x-2">
                      {/* Actions rapides */}
                      <div className="flex space-x-1">
                        {quickActions.slice(0, 2).map((action, index) => (
                          <button
                            key={index}
                            onClick={() => action.action(user.id)}
                            className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded"
                            title={action.label}
                          >
                            <action.icon className="h-4 w-4" />
                          </button>
                        ))}
                      </div>
                      
                      {/* Menu déroulant pour plus d'actions */}
                      <div className="relative">
                        <button
                          onClick={() => toggleActions(user.id)}
                          className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        
                        {activeActions === user.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-lg border border-gray-800 z-10">
                            <div className="py-1">
                              {quickActions.map((action, index) => (
                                <button
                                  key={index}
                                  onClick={() => {
                                    action.action(user.id);
                                    setActiveActions(null);
                                  }}
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-400 hover:bg-gray-800"
                                >
                                  <action.icon className="h-4 w-4 mr-2" />
                                  {action.label}
                                </button>
                              ))}
                              <div className="border-t border-gray-800 my-1"></div>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:bg-red-900">
                                <XCircle className="h-4 w-4 mr-2" />
                                Désactiver le compte
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-800 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Affichage de {filteredUsers.length} utilisateurs
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-800 rounded text-sm text-[#3dff0d] hover:bg-gray-800">
              Précédent
            </button>
            <span className="text-sm text-gray-400">Page 1 sur 2</span>
            <button className="px-3 py-1 border border-gray-800 rounded text-sm text-[#3dff0d] hover:bg-gray-800">
              Suivant
            </button>
          </div>
        </div>
      </div>

      {/* Légende des statuts */}
      <div className="mt-6 flex items-center space-x-4 text-sm text-gray-400">
        <div className="flex items-center">
          <div className="h-3 w-3 rounded-full bg-green-900 border border-green-400 mr-1"></div>
          <span>Actif : Utilisateur connecté récemment</span>
        </div>
        <div className="flex items-center">
          <div className="h-3 w-3 rounded-full bg-red-900 border border-red-400 mr-1"></div>
          <span>Échec : Problème de connexion détecté</span>
        </div>
      </div>
    </div>
  );
};

export default UsersManagementPage;