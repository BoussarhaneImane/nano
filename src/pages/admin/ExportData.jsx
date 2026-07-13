import React from 'react';
import { useState } from "react";
import {
  Download,
  FileSpreadsheet,
  FileText,
  Calendar,
  Filter,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Database,
  Users,
  Package,
  BarChart3,
  CreditCard,
} from "lucide-react";

const exportHistory = [
  {
    id: "1",
    type: "orders",
    format: "csv",
    dateRange: "2024-01-01 to 2024-01-31",
    status: "completed",
    createdAt: "2024-01-15 10:30:00",
    downloadUrl: "#",
    fileSize: "2.4 MB",
  },
  {
    id: "2",
    type: "customers",
    format: "excel",
    dateRange: "2023-12-01 to 2023-12-31",
    status: "completed",
    createdAt: "2024-01-12 14:20:00",
    downloadUrl: "#",
    fileSize: "1.8 MB",
  },
  {
    id: "3",
    type: "products",
    format: "pdf",
    dateRange: "Tout le temps",
    status: "processing",
    createdAt: "2024-01-14 09:15:00",
    downloadUrl: null,
    fileSize: null,
  },
  {
    id: "4",
    type: "analytics",
    format: "csv",
    dateRange: "2024-01-01 to 2024-01-14",
    status: "failed",
    createdAt: "2024-01-13 16:45:00",
    downloadUrl: null,
    fileSize: null,
  },
  {
    id: "5",
    type: "bills",
    format: "excel",
    dateRange: "2024-01-01 to 2024-01-31",
    status: "completed",
    createdAt: "2024-01-16 11:20:00",
    downloadUrl: "#",
    fileSize: "3.1 MB",
  },
  {
    id: "6",
    type: "orders",
    format: "pdf",
    dateRange: "2023-12-01 to 2023-12-31",
    status: "completed",
    createdAt: "2024-01-10 08:45:00",
    downloadUrl: "#",
    fileSize: "4.2 MB",
  },
  {
    id: "7",
    type: "customers",
    format: "csv",
    dateRange: "Tout le temps",
    status: "processing",
    createdAt: "2024-01-17 15:30:00",
    downloadUrl: null,
    fileSize: null,
  },
  {
    id: "8",
    type: "analytics",
    format: "excel",
    dateRange: "2023-11-01 to 2023-11-30",
    status: "failed",
    createdAt: "2024-01-11 13:15:00",
    downloadUrl: null,
    fileSize: null,
  },
];

export default function ExportData() {
  const [selectedType, setSelectedType] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-900 text-green-400 border-green-800";
      case "processing":
        return "bg-blue-900 text-blue-400 border-blue-800";
      case "failed":
        return "bg-red-900 text-red-400 border-red-800";
      default:
        return "bg-gray-900 text-gray-400 border-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Terminé";
      case "processing":
        return "En cours";
      case "failed":
        return "Échec";
      default:
        return status;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "orders":
        return <Package className="h-4 w-4" />;
      case "customers":
        return <Users className="h-4 w-4" />;
      case "products":
        return <Database className="h-4 w-4" />;
      case "bills":
        return <CreditCard className="h-4 w-4" />;
      case "analytics":
        return <BarChart3 className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case "orders":
        return "Commandes";
      case "customers":
        return "Clients";
      case "products":
        return "Produits";
      case "bills":
        return "Factures";
      case "analytics":
        return "Analytiques";
      default:
        return type;
    }
  };

  const getFormatIcon = (format) => {
    switch (format) {
      case "csv":
        return <FileSpreadsheet className="h-4 w-4" />;
      case "excel":
        return <FileSpreadsheet className="h-4 w-4" />;
      case "pdf":
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getFormatText = (format) => {
    switch (format) {
      case "csv":
        return "CSV";
      case "excel":
        return "Excel";
      case "pdf":
        return "PDF";
      default:
        return format;
    }
  };

  // Calcul de la pagination
  const totalItems = exportHistory.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentExports = exportHistory.slice(startIndex, endIndex);

  // Gestionnaires de pagination
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToFirstPage = () => goToPage(1);
  const goToLastPage = () => goToPage(totalPages);
  const goToPreviousPage = () => goToPage(currentPage - 1);
  const goToNextPage = () => goToPage(currentPage + 1);

  // Générer les numéros de page à afficher
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const formatDate = (dateString) => {
    return new Date(dateString.replace(" ", "T")).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6 bg-black min-h-screen p-4">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-[#3dff0d]">Export des Données</h1>
        <p className="text-gray-400">
          Exportez vos données commerciales dans différents formats pour
          l'analyse et les rapports
        </p>
      </div>

      {/* Formulaire d'export */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center">
            <Download className="mr-2 h-5 w-5 text-[#3dff0d]" />
            <h2 className="text-lg font-semibold text-[#3dff0d]">
              Nouvel Export
            </h2>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">
                Type de Données
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              >
                <option value="">Sélectionnez un type</option>
                <option value="orders">📦 Commandes</option>
                <option value="customers">👥 Clients</option>
                <option value="products">🛒 Produits</option>
                <option value="bills">💰 Factures</option>
                <option value="analytics">📊 Analytiques</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">
                Format
              </label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              >
                <option value="">Sélectionnez un format</option>
                <option value="csv">CSV</option>
                <option value="excel">Excel</option>
                <option value="pdf">PDF</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">
                Période
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
              >
                <option value="">Sélectionnez une période</option>
                <option value="last-7-days">7 derniers jours</option>
                <option value="last-30-days">30 derniers jours</option>
                <option value="last-90-days">90 derniers jours</option>
                <option value="this-year">Cette année</option>
                <option value="all-time">Tout le temps</option>
                <option value="custom">Période personnalisée</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              className="flex items-center space-x-2 px-4 py-2 bg-[#3dff0d] text-black rounded-xl hover:bg-[#2ecc0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedType || !selectedFormat || !dateRange}
            >
              <Download className="h-4 w-4" />
              <span>Démarrer l'Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Options d'export rapide */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-800 rounded-lg">
              <FileSpreadsheet className="h-5 w-5 text-[#3dff0d]" />
            </div>
            <div>
              <h3 className="font-medium text-[#3dff0d]">Rapport Commandes</h3>
              <p className="text-sm text-gray-400">30 derniers jours</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-800 rounded-lg">
              <FileSpreadsheet className="h-5 w-5 text-[#3dff0d]" />
            </div>
            <div>
              <h3 className="font-medium text-[#3dff0d]">Base Clients</h3>
              <p className="text-sm text-gray-400">Tous les clients actifs</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-800 rounded-lg">
              <FileText className="h-5 w-5 text-[#3dff0d]" />
            </div>
            <div>
              <h3 className="font-medium text-[#3dff0d]">Rapport Financier</h3>
              <p className="text-sm text-gray-400">Ce mois</p>
            </div>
          </div>
        </div>
      </div>

      {/* Historique des exports */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Clock className="mr-2 h-5 w-5 text-[#3dff0d]" />
              <h2 className="text-lg font-semibold text-[#3dff0d]">
                Historique des Exports
              </h2>
              <span className="ml-2 px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
                {exportHistory.length} export(s)
              </span>
            </div>
            <div className="text-sm text-gray-400">
              Affichage {startIndex + 1}-{Math.min(endIndex, totalItems)} sur{" "}
              {totalItems}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800 border-b border-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Type de Données
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Format
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Période
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Créé le
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Taille
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-900 divide-y divide-gray-800">
              {currentExports.map((export_item) => (
                <tr
                  key={export_item.id}
                  className="hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-gray-800 rounded-lg">
                        {getTypeIcon(export_item.type)}
                      </div>
                      <span className="font-medium text-[#3dff0d]">
                        {getTypeText(export_item.type)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-gray-800 rounded-lg">
                        {getFormatIcon(export_item.format)}
                      </div>
                      <span className="text-sm text-gray-400">
                        {getFormatText(export_item.format)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {export_item.dateRange}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                        export_item.status
                      )}`}
                    >
                      {getStatusText(export_item.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(export_item.createdAt)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {export_item.fileSize || "-"}
                  </td>
                  <td className="px-6 py-4">
                    {export_item.status === "completed" &&
                    export_item.downloadUrl ? (
                      <button
                        className="p-2 text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
                        title="Télécharger"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    ) : (
                      <span className="text-sm text-gray-700">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-800 bg-gray-900">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-400">
                Page {currentPage} sur {totalPages}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Première page"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>

                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Page précédente"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {getPageNumbers().map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      currentPage === page
                        ? "bg-[#3dff0d] text-black" : "text-gray-400 hover:bg-gray-800 hover:text-[#3dff0d]"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Page suivante"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Dernière page"
                >
                  <ChevronsRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Statistiques d'export */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-[#3dff0d]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Exports ce Mois</p>
              <p className="text-2xl font-bold">12</p>
            </div>
            <Download className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-[#3dff0d]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Taux de Réussite</p>
              <p className="text-2xl font-bold">83%</p>
            </div>
            <FileSpreadsheet className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-[#3dff0d]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Données Exportées</p>
              <p className="text-2xl font-bold">156 MB</p>
            </div>
            <Database className="h-8 w-8 opacity-90" />
          </div>
        </div>
      </div>
    </div>
  );
}
