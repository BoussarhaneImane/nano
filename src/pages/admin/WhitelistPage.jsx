import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle,
  Filter,
  ShieldCheck
} from 'lucide-react';

const WhitelistPage = () => {
  // Données d'exemple pour la liste blanche
  const [users, setUsers] = useState([
    { id: 1, email: 'admin@company.com', status: 'active', date: '2024-01-15' },
    { id: 2, email: 'manager@company.com', status: 'active', date: '2024-01-20' },
    { id: 3, email: 'user@external.com', status: 'pending', date: '2024-01-25' },
    { id: 4, email: 'guest@company.com', status: 'inactive', date: '2024-01-10' },
    { id: 5, email: 'support@company.com', status: 'active', date: '2024-01-05' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmail, setNewEmail] = useState('');

  // Filtrer les utilisateurs
  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gestion des statuts
  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Filter },
      inactive: { color: 'bg-red-100 text-red-800', icon: XCircle },
    };
    
    const config = statusConfig[status] || statusConfig.inactive;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {status === 'active' ? 'Actif' : status === 'pending' ? 'En attente' : 'Inactif'}
      </span>
    );
  };

  // Ajouter un utilisateur
  const handleAddUser = () => {
    if (newEmail.trim()) {
      const newUser = {
        id: users.length + 1,
        email: newEmail.trim(),
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
      };
      setUsers([...users, newUser]);
      setNewEmail('');
      setShowAddModal(false);
    }
  };

  // Supprimer un utilisateur
  const handleDeleteUser = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur de la liste blanche ?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <div className="p-6 mt-14 bg-black min-h-screen" >
      {/* En-tête */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#3dff0d] flex items-center">
              <ShieldCheck className="h-8 w-8 mr-3 text-[#3dff0d]" />
              Gestion de la Liste Blanche
            </h1>
            <p className="text-gray-300 mt-2">
              Gérez les adresses emails autorisées à accéder à l'administration
            </p>
          </div>
        </div>
      </div>

      {/* Barre d'outils */}
      <div className="bg-gray-900/95 rounded-xl border border-gray-800 p-4 mb-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            {/* Recherche */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un email ou un statut..."
                className="pl-10 pr-4 py-2 w-full border border-gray-700 bg-gray-800 text-[#3dff0d] placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filtres */}
            <button className="flex items-center px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 text-[#3dff0d]">
              <Filter className="h-4 w-4 mr-2" />
              Filtres
            </button>
          </div>

          {/* Bouton Ajouter */}
          <button
            onClick={() => setShowAddModal(true)}
            className="ml-4 flex items-center px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2bb800] transition-colors font-bold"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un email
          </button>
        </div>
      </div>

      {/* Tableau */}
      <div className="bg-gray-900/95 rounded-xl border border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-800">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#3dff0d] uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date d'ajout
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-900/95 divide-y divide-gray-800">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-800">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-[#3dff0d]">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {user.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="text-[#3dff0d] hover:text-[#2bb800] p-1 hover:bg-gray-800 rounded"
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-500 hover:text-red-700 p-1 hover:bg-gray-800 rounded"
                        title="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <select
                        value={user.status}
                        onChange={(e) => {
                          const updatedUsers = users.map(u =>
                            u.id === user.id ? { ...u, status: e.target.value } : u
                          );
                          setUsers(updatedUsers);
                        }}
                        className="text-sm border border-gray-700 bg-gray-800 text-[#3dff0d] rounded px-2 py-1 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d]"
                      >
                        <option value="active">Actif</option>
                        <option value="pending">En attente</option>
                        <option value="inactive">Inactif</option>
                      </select>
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
            Affichage de {filteredUsers.length} sur {users.length} emails
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-700 rounded text-sm hover:bg-gray-800 text-[#3dff0d]">
              Précédent
            </button>
            <button className="px-3 py-1 bg-[#3dff0d] text-black rounded text-sm hover:bg-[#2bb800] font-bold">
              1
            </button>
            <button className="px-3 py-1 border border-gray-700 rounded text-sm hover:bg-gray-800 text-[#3dff0d]">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </div>

      {/* Modal Ajout */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-gray-900/95 rounded-xl p-6 w-full max-w-md border border-gray-800">
            <h3 className="text-lg font-semibold mb-4 text-[#3dff0d]">Ajouter un email à la liste blanche</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#3dff0d] mb-2">
                Adresse email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-700 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d]"
                placeholder="email@exemple.com"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 text-[#3dff0d]"
              >
                Annuler
              </button>
              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2bb800] font-bold"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Modification */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-gray-900/95 rounded-xl p-6 w-full max-w-md border border-gray-800">
            <h3 className="text-lg font-semibold mb-4 text-[#3dff0d]">Modifier l'utilisateur</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#3dff0d] mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-700 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d]"
                value={selectedUser.email}
                onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#3dff0d] mb-2">
                Statut
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-700 bg-gray-800 text-[#3dff0d] rounded-lg focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d]"
                value={selectedUser.status}
                onChange={(e) => setSelectedUser({...selectedUser, status: e.target.value})}
              >
                <option value="active">Actif</option>
                <option value="pending">En attente</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 text-[#3dff0d]"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  const updatedUsers = users.map(u =>
                    u.id === selectedUser.id ? selectedUser : u
                  );
                  setUsers(updatedUsers);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2bb800] font-bold"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhitelistPage;