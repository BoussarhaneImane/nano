import React from 'react';
import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Mail,
  Phone,
  User,
  Eye,
  ChevronDown,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
} from "lucide-react";
import { ConfirmDialog, CustomerDialog } from "../../components/admin/dialogs";

const customersData = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Martin",
    email: "jean.martin@example.com",
    phone: "+33 1 23 45 67 89",
    status: "active",
    totalOrders: 12,
    totalSpent: 2450.0,
    lastOrder: "2024-01-15",
    joinDate: "2023-08-15",
    address: "123 Rue de l'Example, 75001 Paris, France",
    city: "Paris",
    postalCode: "75001",
    country: "France",
  },
  {
    id: "2",
    firstName: "Marie",
    lastName: "Dubois",
    email: "marie.dubois@example.com",
    phone: "+33 1 98 76 54 32",
    status: "active",
    totalOrders: 8,
    totalSpent: 1890.5,
    lastOrder: "2024-01-12",
    joinDate: "2023-11-02",
    address: "456 Avenue Principale, 69002 Lyon, France",
    city: "Lyon",
    postalCode: "69002",
    country: "France",
  },
  {
    id: "3",
    firstName: "Pierre",
    lastName: "Lambert",
    email: "pierre.lambert@example.com",
    phone: "+33 1 45 67 89 01",
    status: "inactive",
    totalOrders: 3,
    totalSpent: 567.25,
    lastOrder: "2023-12-01",
    joinDate: "2023-06-20",
    address: "789 Boulevard Central, 13001 Marseille, France",
    city: "Marseille",
    postalCode: "13001",
    country: "France",
  },
  {
    id: "4",
    firstName: "Sophie",
    lastName: "Moreau",
    email: "sophie.moreau@example.com",
    phone: "+33 1 32 10 98 76",
    status: "active",
    totalOrders: 15,
    totalSpent: 3240.75,
    lastOrder: "2024-01-14",
    joinDate: "2023-04-10",
    address: "321 Rue du Commerce, 31000 Toulouse, France",
    city: "Toulouse",
    postalCode: "31000",
    country: "France",
  },
  {
    id: "5",
    firstName: "Thomas",
    lastName: "Bernard",
    email: "thomas.bernard@example.com",
    phone: "+33 1 65 43 21 09",
    status: "blocked",
    totalOrders: 2,
    totalSpent: 189.99,
    lastOrder: "2023-10-15",
    joinDate: "2023-09-05",
    address: "654 Place du Marché, 59000 Lille, France",
    city: "Lille",
    postalCode: "59000",
    country: "France",
  },
  {
    id: "6",
    firstName: "Nathalie",
    lastName: "Roux",
    email: "nathalie.roux@example.com",
    phone: "+33 1 77 88 99 00",
    status: "active",
    totalOrders: 7,
    totalSpent: 1234.56,
    lastOrder: "2024-01-10",
    joinDate: "2023-12-01",
    address: "987 Chemin des Fleurs, 33000 Bordeaux, France",
    city: "Bordeaux",
    postalCode: "33000",
    country: "France",
  },
  {
    id: "7",
    firstName: "Marc",
    lastName: "Lefebvre",
    email: "marc.lefebvre@example.com",
    phone: "+33 1 22 33 44 55",
    status: "active",
    totalOrders: 21,
    totalSpent: 4567.89,
    lastOrder: "2024-01-18",
    joinDate: "2023-03-15",
    address: "159 Rue de la Gare, 44000 Nantes, France",
    city: "Nantes",
    postalCode: "44000",
    country: "France",
  },
  {
    id: "8",
    firstName: "Julie",
    lastName: "Petit",
    email: "julie.petit@example.com",
    phone: "+33 1 66 77 88 99",
    status: "inactive",
    totalOrders: 1,
    totalSpent: 89.99,
    lastOrder: "2023-11-20",
    joinDate: "2023-10-10",
    address: "753 Avenue Victor Hugo, 06000 Nice, France",
    city: "Nice",
    postalCode: "06000",
    country: "France",
  },
  {
    id: "9",
    firstName: "David",
    lastName: "Morel",
    email: "david.morel@example.com",
    phone: "+33 1 44 55 66 77",
    status: "active",
    totalOrders: 9,
    totalSpent: 1789.0,
    lastOrder: "2024-01-16",
    joinDate: "2023-07-22",
    address: "246 Boulevard Saint-Germain, 75006 Paris, France",
    city: "Paris",
    postalCode: "75006",
    country: "France",
  },
  {
    id: "10",
    firstName: "Isabelle",
    lastName: "Girard",
    email: "isabelle.girard@example.com",
    phone: "+33 1 99 88 77 66",
    status: "blocked",
    totalOrders: 4,
    totalSpent: 456.0,
    lastOrder: "2023-09-30",
    joinDate: "2023-05-18",
    address: "864 Rue de la République, 69001 Lyon, France",
    city: "Lyon",
    postalCode: "69001",
    country: "France",
  },
  {
    id: "11",
    firstName: "Antoine",
    lastName: "Blanc",
    email: "antoine.blanc@example.com",
    phone: "+33 1 11 22 33 44",
    status: "active",
    totalOrders: 14,
    totalSpent: 2987.5,
    lastOrder: "2024-01-17",
    joinDate: "2023-02-28",
    address: "123 Avenue des Champs-Élysées, 75008 Paris, France",
    city: "Paris",
    postalCode: "75008",
    country: "France",
  },
  {
    id: "12",
    firstName: "Céline",
    lastName: "Noir",
    email: "celine.noir@example.com",
    phone: "+33 1 55 44 33 22",
    status: "active",
    totalOrders: 6,
    totalSpent: 987.25,
    lastOrder: "2024-01-13",
    joinDate: "2023-11-15",
    address: "456 Rue du Faubourg Saint-Honoré, 75008 Paris, France",
    city: "Paris",
    postalCode: "75008",
    country: "France",
  },
];

// Customer Details Dialog Component
function CustomerDetailsDialog({ isOpen = false, onClose, customer = null }) {
  if (!isOpen || !customer) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <User className="h-6 w-6 text-[#3dff0d]" />
            <div>
              <h2 className="text-xl font-semibold text-[#3dff0d]">
                Profil Client
              </h2>
              <p className="text-sm text-gray-400">
                {customer.firstName} {customer.lastName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Informations personnelles */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#3dff0d]">
              Informations Personnelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Prénom
                </label>
                <p className="text-[#3dff0d] bg-gray-800 rounded-lg px-3 py-2">
                  {customer.firstName}
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Nom</label>
                <p className="text-[#3dff0d] bg-gray-800 rounded-lg px-3 py-2">
                  {customer.lastName}
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Email
                </label>
                <p className="text-[#3dff0d] bg-gray-800 rounded-lg px-3 py-2 flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-gray-400" />
                  {customer.email}
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Téléphone
                </label>
                <p className="text-[#3dff0d] bg-gray-800 rounded-lg px-3 py-2 flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  {customer.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Adresse */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#3dff0d]">Adresse</h3>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="font-medium text-[#3dff0d]">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="text-sm text-gray-400 mt-1">{customer.address}</p>
              <p className="text-sm text-gray-400">
                {customer.postalCode} {customer.city}
              </p>
              <p className="text-sm text-gray-400">{customer.country}</p>
            </div>
          </div>

          {/* Statistiques */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#3dff0d]">Statistiques</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#3dff0d]">
                  {customer.totalOrders}
                </p>
                <p className="text-sm text-gray-400">Commandes</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#3dff0d]">
                  ${customer.totalSpent.toFixed(2)}
                </p>
                <p className="text-sm text-gray-400">Total Dépensé</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#3dff0d]">
                  {customer.totalOrders > 0
                    ? `$${(customer.totalSpent / customer.totalOrders).toFixed(
                        2
                      )}`
                    : "$0.00"}
                </p>
                <p className="text-sm text-gray-400">Moyenne/Commande</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#3dff0d]">
                  {new Date(customer.joinDate).toLocaleDateString("fr-FR")}
                </p>
                <p className="text-sm text-gray-400">Date d'inscription</p>
              </div>
            </div>
          </div>

          {/* Historique des commandes récentes */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#3dff0d]">
              Dernière Commande
            </h3>
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#3dff0d]">
                    Commande du{" "}
                    {new Date(customer.lastOrder).toLocaleDateString("fr-FR")}
                  </p>
                  <p className="text-sm text-gray-400">Statut: Livré</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#3dff0d]">
                    $
                    {customer.totalSpent > 100
                      ? (customer.totalSpent * 0.2).toFixed(2)
                      : customer.totalSpent.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-400">Montant</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[#3dff0d] bg-gray-900 border border-gray-700 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3dff0d]/40 transition-colors"
          >
            Fermer
          </button>
          <button className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#32cc0a] focus:outline-none focus:ring-2 focus:ring-[#3dff0d]/40 transition-colors">
            Envoyer un Email
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CustomersManager() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [customers, setCustomers] = useState(customersData);

  // États pour les dialogues
  const [showCustomerDetails, setShowCustomerDetails] = useState(false);
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [actionType, setActionType] = useState(""); // "delete", "block", "activate"
  const [isLoading, setIsLoading] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "blocked":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "Actif";
      case "inactive":
        return "Inactif";
      case "blocked":
        return "Bloqué";
      default:
        return status;
    }
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Filtrer les clients
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      `${customer.firstName} ${customer.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm);

    const matchesStatus =
      selectedStatus === "all" || customer.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Calcul de la pagination
  const totalItems = filteredCustomers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

  // Gestionnaires de pagination
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToFirstPage = () => goToPage(1);
  const goToLastPage = () => goToPage(totalPages);
  const goToPreviousPage = () => goToPage(currentPage - 1);
  const goToNextPage = () => goToPage(currentPage + 1);

  // Handlers pour les dialogues
  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerDetails(true);
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerDialog(true);
  };

  const handleAddCustomer = () => {
    setSelectedCustomer(null);
    setShowCustomerDialog(true);
  };

  const handleDeleteCustomer = (customer) => {
    setSelectedCustomer(customer);
    setActionType("delete");
    setShowConfirmDialog(true);
  };

  const handleBlockCustomer = (customer) => {
    setSelectedCustomer(customer);
    setActionType("block");
    setShowConfirmDialog(true);
  };

  const handleActivateCustomer = (customer) => {
    setSelectedCustomer(customer);
    setActionType("activate");
    setShowConfirmDialog(true);
  };

  const handleSaveCustomer = async (formData) => {
    setIsLoading(true);
    try {
      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (selectedCustomer) {
        // Mettre à jour le client existant
        setCustomers((prev) =>
          prev.map((customer) =>
            customer.id === selectedCustomer.id
              ? {
                  ...customer,
                  ...formData,
                  // Garder les statistiques existantes pour les clients modifiés
                  totalOrders: customer.totalOrders,
                  totalSpent: customer.totalSpent,
                  lastOrder: customer.lastOrder,
                  joinDate: customer.joinDate,
                }
              : customer
          )
        );
      } else {
        // Ajouter un nouveau client
        const newCustomer = {
          ...formData,
          id: String(customers.length + 1),
          totalOrders: 0,
          totalSpent: 0,
          lastOrder: "Aucune commande",
          joinDate: new Date().toISOString().split("T")[0],
          status: "active",
        };
        setCustomers((prev) => [newCustomer, ...prev]);
      }

      setShowCustomerDialog(false);
      setSelectedCustomer(null);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmAction = async () => {
    setIsLoading(true);
    try {
      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (actionType === "delete") {
        // Supprimer le client
        setCustomers((prev) =>
          prev.filter((customer) => customer.id !== selectedCustomer.id)
        );
      } else if (actionType === "block") {
        // Bloquer le client
        setCustomers((prev) =>
          prev.map((customer) =>
            customer.id === selectedCustomer.id
              ? { ...customer, status: "blocked" }
              : customer
          )
        );
      } else if (actionType === "activate") {
        // Activer le client
        setCustomers((prev) =>
          prev.map((customer) =>
            customer.id === selectedCustomer.id
              ? { ...customer, status: "active" }
              : customer
          )
        );
      }

      setShowConfirmDialog(false);
      setSelectedCustomer(null);
      setActionType("");
    } catch (error) {
      console.error("Erreur lors de l'action:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getConfirmDialogConfig = () => {
    switch (actionType) {
      case "delete":
        return {
          title: "Supprimer le client",
          message: `Êtes-vous sûr de vouloir supprimer définitivement ${selectedCustomer?.firstName} ${selectedCustomer?.lastName} ? Cette action est irréversible.`,
          confirmText: "Supprimer définitivement",
          type: "error",
        };
      case "block":
        return {
          title: "Bloquer le client",
          message: `Êtes-vous sûr de vouloir bloquer ${selectedCustomer?.firstName} ${selectedCustomer?.lastName} ? Le client ne pourra plus passer de commandes.`,
          confirmText: "Bloquer le client",
          type: "warning",
        };
      case "activate":
        return {
          title: "Activer le client",
          message: `Êtes-vous sûr de vouloir activer ${selectedCustomer?.firstName} ${selectedCustomer?.lastName} ? Le client pourra à nouveau passer des commandes.`,
          confirmText: "Activer le client",
          type: "info",
        };
      default:
        return {
          title: "Confirmation",
          message: "Êtes-vous sûr de vouloir effectuer cette action ?",
          confirmText: "Confirmer",
          type: "warning",
        };
    }
  };

  // Calcul des statistiques
  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === "active").length;
  const inactiveCustomers = customers.filter(
    (c) => c.status === "inactive"
  ).length;
  const blockedCustomers = customers.filter(
    (c) => c.status === "blocked"
  ).length;

  // Générer les numéros de page à afficher
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Ajuster si on est près de la fin
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Clients
          </h1>
          <p className="text-gray-600">
            Gérez votre base de clients et vos relations
          </p>
        </div>
        <button
          onClick={handleAddCustomer}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter un Client</span>
        </button>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{totalCustomers}</p>
            <p className="text-sm text-gray-600">Clients Total</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {activeCustomers}
            </p>
            <p className="text-sm text-gray-600">Actifs</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {inactiveCustomers}
            </p>
            <p className="text-sm text-gray-600">Inactifs</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {blockedCustomers}
            </p>
            <p className="text-sm text-gray-600">Bloqués</p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Filtres et Recherche
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filtres</span>
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                placeholder="Rechercher un client par nom, email, téléphone..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // Reset à la première page lors de la recherche
                }}
                className="pl-10 w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>

            {showFilters && (
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={selectedStatus}
                  onChange={(e) => {
                    setSelectedStatus(e.target.value);
                    setCurrentPage(1); // Reset à la première page lors du changement de filtre
                  }}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="active">Actif</option>
                  <option value="inactive">Inactif</option>
                  <option value="blocked">Bloqué</option>
                </select>

                {/* Sélecteur d'éléments par page */}
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="5">5 par page</option>
                  <option value="10">10 par page</option>
                  <option value="20">20 par page</option>
                  <option value="50">50 par page</option>
                </select>
              </div>
            )}

            <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <Download className="h-4 w-4" />
              <span>Exporter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tableau des Clients */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <User className="mr-2 h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Base de Données Clients
              </h2>
              <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {filteredCustomers.length} client(s)
              </span>
            </div>
            <div className="text-sm text-gray-500">
              Affichage {startIndex + 1}-{Math.min(endIndex, totalItems)} sur{" "}
              {totalItems}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Commandes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Dépensé
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dernière Commande
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {getInitials(customer.firstName, customer.lastName)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {customer.firstName} {customer.lastName}
                        </p>
                        <p className="text-sm text-gray-500">
                          Inscrit le {formatDate(customer.joinDate)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span className="text-sm text-gray-700">
                          {customer.email}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span className="text-sm text-gray-700">
                          {customer.phone}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {customer.totalOrders}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900 text-lg">
                      ${customer.totalSpent.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(customer.lastOrder)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                        customer.status
                      )}`}
                    >
                      {getStatusText(customer.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleViewCustomer(customer)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Voir profil"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditCustomer(customer)}
                        className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      {customer.status === "active" && (
                        <button
                          onClick={() => handleBlockCustomer(customer)}
                          className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                          title="Bloquer le client"
                        >
                          <User className="h-4 w-4" />
                        </button>
                      )}
                      {(customer.status === "inactive" ||
                        customer.status === "blocked") && (
                        <button
                          onClick={() => handleActivateCustomer(customer)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Activer le client"
                        >
                          <User className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteCustomer(customer)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Aucun client trouvé</p>
              <p className="text-gray-400 text-sm mt-1">
                Essayez de modifier vos critères de recherche
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Page {currentPage} sur {totalPages}
              </div>

              <div className="flex items-center space-x-2">
                {/* Première page */}
                <button
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Première page"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>

                {/* Page précédente */}
                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Page précédente"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Numéros de page */}
                {getPageNumbers().map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-white hover:text-gray-900"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Page suivante */}
                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Page suivante"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Dernière page */}
                <button
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Dernière page"
                >
                  <ChevronsRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Résumé des performances */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Valeur Moyenne Client</p>
              <p className="text-2xl font-bold">$1,467.50</p>
            </div>
            <User className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Taux de Fidélisation</p>
              <p className="text-2xl font-bold">84.5%</p>
            </div>
            <Eye className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Nouveaux Clients (30j)</p>
              <p className="text-2xl font-bold">23</p>
            </div>
            <Plus className="h-8 w-8 opacity-90" />
          </div>
        </div>
      </div>

      {/* Dialogues */}
      <CustomerDetailsDialog
        isOpen={showCustomerDetails}
        onClose={() => {
          setShowCustomerDetails(false);
          setSelectedCustomer(null);
        }}
        customer={selectedCustomer}
      />

      <CustomerDialog
        isOpen={showCustomerDialog}
        onClose={() => {
          setShowCustomerDialog(false);
          setSelectedCustomer(null);
        }}
        onSave={handleSaveCustomer}
        customer={selectedCustomer}
        isLoading={isLoading}
      />

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setSelectedCustomer(null);
          setActionType("");
        }}
        onConfirm={handleConfirmAction}
        isLoading={isLoading}
        {...getConfirmDialogConfig()}
      />
    </div>
  );
}
