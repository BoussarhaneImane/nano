import { useState, useEffect, useCallback, useMemo } from "react";
import React from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Package,
  ChevronDown,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import { ConfirmDialog, ProductDialog } from "../../components/admin/dialogs";
import { productsAPI } from  "../../api/productsAPI";

export default function StockManager() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    totalProducts: 0,
    inStockCount: 0,
    lowStockCount: 0,
    outOfStockCount: 0,
  });
  // États pour les dialogues
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showProductDialog, setShowProductDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Debounce search term
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    loadProducts();
    loadStats();
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  // Reload products when filters change
  useEffect(() => {
    loadProducts();
  }, [debouncedSearchTerm, selectedCategory]);

  const getStatusColor = (status) => {
    switch (status) {
      case "in-stock":
        return "bg-green-100 text-green-800 border-green-200";
      case "low-stock":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "out-of-stock":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "in-stock":
        return <CheckCircle className="h-3 w-3" />;
      case "low-stock":
        return <AlertTriangle className="h-3 w-3" />;
      case "out-of-stock":
        return <XCircle className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "in-stock":
        return "En Stock";
      case "low-stock":
        return "Stock Faible";
      case "out-of-stock":
        return "Rupture";
      default:
        return status;
    }
  };

  const loadProducts = async (filters = {}) => {
    setIsLoading(true);
    try {
      const params = {
        search: debouncedSearchTerm || undefined,
        category: selectedCategory !== "all" ? selectedCategory : undefined,
        ...filters,
      };

      const response = await productsAPI.getProducts(params);
      if (response.data.success) {
        setProducts(response.data.data.products);
      }
    } catch (error) {
      console.error("Error loading products:", error);
      alert("Erreur lors du chargement des produits");
    } finally {
      setIsLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await productsAPI.getStockStats();
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const categories = useMemo(() => {
    const allCategories = products.map((item) => item.category);
    return [...new Set(allCategories)].sort();
  }, [products]);

  const filteredData = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const getStockLevelColor = (stock, threshold) => {
    if (stock === 0) return "text-red-600 font-bold";
    if (stock <= threshold) return "text-yellow-600 font-semibold";
    return "text-green-600";
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setShowProductDialog(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowProductDialog(true);
  };

  const handleDeleteProduct = (product) => {
    setProductToDelete(product);
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = async () => {
    setActionLoading(true);
    try {
      await productsAPI.deleteProduct(productToDelete._id);

      // Remove from local state
      setProducts(products.filter((p) => p._id !== productToDelete._id));
      // Reload stats
      await loadStats();

      console.log("Produit supprimé avec succès");
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      alert("Erreur lors de la suppression du produit");
    } finally {
      setActionLoading(false);
      setShowConfirmDialog(false);
      setProductToDelete(null);
    }
  };

  const handleSaveProduct = async (productData) => {
    setActionLoading(true);
    try {
      if (selectedProduct) {
        // Update existing product
        const response = await productsAPI.updateProduct(
          selectedProduct._id,
          productData
        );
        if (response.data.success) {
          // Update local state with the updated product
          setProducts(
            products.map((p) =>
              p._id === selectedProduct._id ? response.data.data.product : p
            )
          );
        }
      } else {
        // Create new product
        const response = await productsAPI.createProduct(productData);
        if (response.data.success) {
          // Add to local state
          setProducts([response.data.data.product, ...products]);
        }
      }

      // Reload stats to get updated counts
      await loadStats();

      setShowProductDialog(false);
      setSelectedProduct(null);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      alert("Erreur lors de l'enregistrement du produit");
    } finally {
      setActionLoading(false);
    }
  };

  const handleRefresh = () => {
    loadProducts();
    loadStats();
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#3dff0d]">Gestion du Stock</h1>
          <p className="text-gray-400">
            Gérez votre inventaire et suivez les niveaux de stock
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-gray-400 rounded-xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:ring-offset-2 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Actualiser"
            )}
          </button>
          <button
            onClick={handleAddProduct}
            className="flex items-center space-x-2 px-4 py-2 bg-[#3dff0d] text-black rounded-xl hover:bg-[#2ecc0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:ring-offset-2 transition-all duration-200 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Ajouter un Produit</span>
          </button>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">
                Total Produits
              </p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {stats.totalProducts}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <Package className="h-5 w-5 text-[#3dff0d]" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">En Stock</p>
              <p className="text-2xl font-bold text-green-400">
                {stats.inStockCount}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Stock Faible</p>
              <p className="text-2xl font-bold text-yellow-400">
                {stats.lowStockCount}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Rupture</p>
              <p className="text-2xl font-bold text-red-400">
                {stats.outOfStockCount}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <XCircle className="h-5 w-5 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#3dff0d]">
              Filtres et Recherche
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filtres</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                placeholder="Rechercher un produit, SKU, catégorie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>

            {showFilters && (
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Toutes les catégories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tableau du Stock */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Package className="mr-2 h-5 w-5 text-[#3dff0d]" />
              <h2 className="text-lg font-semibold text-[#3dff0d]">
                Aperçu de l'Inventaire
              </h2>
              <span className="ml-2 px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
                {filteredData.length} produit(s)
              </span>
            </div>
            {isLoading && (
              <div className="flex items-center text-blue-600">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                <span className="text-sm">Chargement...</span>
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-gray-500">Chargement des produits...</p>
            </div>
          ) : (
            <>
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Produit
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Catégorie
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Prix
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
                  {filteredData.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">
                          {item.name}
                        </div>
                        {item.description && (
                          <div className="text-sm text-gray-500 mt-1">
                            {item.description}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.sku}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          <div>
                            <span
                              className={`font-medium ${getStockLevelColor(
                                item.stock,
                                item.threshold
                              )}`}
                            >
                              {item.stock} {item.unit || "unités"}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            Seuil: {item.threshold}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        ${item.price}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                            item.status
                          )}`}
                        >
                          {getStatusIcon(item.status)}
                          <span>{getStatusText(item.status)}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEditProduct(item)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Modifier le produit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(item)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer le produit"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredData.length === 0 && !isLoading && (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
                  <p className="text-gray-400 text-sm mt-1">
                    {searchTerm || selectedCategory !== "all"
                      ? "Essayez de modifier vos critères de recherche"
                      : "Ajoutez votre premier produit"}
                  </p>
                  {!searchTerm && selectedCategory === "all" && (
                    <button
                      onClick={handleAddProduct}
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Ajouter un produit
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setProductToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Supprimer le produit"
        message={`Êtes-vous sûr de vouloir supprimer le produit "${productToDelete?.name}" ? Cette action est irréversible.`}
        confirmText="Supprimer"
        cancelText="Annuler"
        type="warning"
        isLoading={actionLoading}
      />

      <ProductDialog
        isOpen={showProductDialog}
        onClose={() => {
          setShowProductDialog(false);
          setSelectedProduct(null);
        }}
        onSave={handleSaveProduct}
        product={selectedProduct}
        isLoading={actionLoading}
      />
    </div>
  );
}
