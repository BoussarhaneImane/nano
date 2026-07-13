import React from 'react';
import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Package,
  Truck,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Mail,
  Calendar,
  ShoppingCart,
  Info,
  MapPin,
  X,
  User,
  DollarSign,
  Plus,
  RefreshCw,
} from "lucide-react";
import {
  ConfirmDialog,
  OrderDetailsDialog,
} from "../../components/admin/dialogs";
import { orderApi } from "../../api/orders";

// Edit Order Dialog Component
function EditOrderDialog({
  isOpen = false,
  onClose,
  onSave,
  order = null,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    status: "",
    shippingStatus: "",
    trackingNumber: "",
    paymentMethod: "",
    address: "",
  });

  useEffect(() => {
    if (order) {
      setFormData({
        status: order.status || "",
        shippingStatus: order.shippingStatus || "",
        trackingNumber: order.trackingNumber || "",
        paymentMethod: order.paymentMethod || "",
        address: order.customer?.address || "",
      });
    }
  }, [order, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <Edit className="h-6 w-6 text-[#3dff0d]" />
            <h2 className="text-xl font-semibold text-[#3dff0d]">
              Modifier la Commande {order?.orderNumber}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[#3dff0d]">
                Informations Commande
              </h3>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Statut *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  required
                >
                  <option value="">Sélectionnez un statut</option>
                  <option value="pending">En attente</option>
                  <option value="processing">En traitement</option>
                  <option value="shipped">Expédiée</option>
                  <option value="completed">Terminée</option>
                  <option value="cancelled">Annulée</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Livraison *
                </label>
                <select
                  value={formData.shippingStatus}
                  onChange={(e) =>
                    handleChange("shippingStatus", e.target.value)
                  }
                  className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  required
                >
                  <option value="">Sélectionnez le statut de livraison</option>
                  <option value="En attente">En attente</option>
                  <option value="Préparation">Préparation</option>
                  <option value="Expédié">Expédié</option>
                  <option value="Livré">Livré</option>
                  <option value="Annulé">Annulé</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Numéro de suivi
                </label>
                <input
                  type="text"
                  value={formData.trackingNumber}
                  onChange={(e) =>
                    handleChange("trackingNumber", e.target.value)
                  }
                  className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  placeholder="TRK-123456789"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[#3dff0d]">
                Informations Client
              </h3>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Méthode de paiement *
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    handleChange("paymentMethod", e.target.value)
                  }
                  className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  required
                >
                  <option value="">Sélectionnez le paiement</option>
                  <option value="Carte de crédit">Carte de crédit</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Virement bancaire">Virement bancaire</option>
                  <option value="À la livraison">À la livraison</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">
                  Adresse de livraison *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    rows={3}
                    className="w-full bg-black border border-gray-800 rounded-lg pl-10 pr-3 py-2 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                    placeholder="Adresse complète de livraison..."
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-gray-400 bg-black border border-gray-800 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-[#3dff0d] text-black rounded-lg hover:bg-[#2ecc0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Enregistrement...</span>
                </div>
              ) : (
                "Mettre à jour"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Update Status Dialog Component
function UpdateStatusDialog({
  isOpen = false,
  onClose,
  onUpdate,
  order = null,
  isLoading = false,
}) {
  const [selectedStatus, setSelectedStatus] = useState("");

  useEffect(() => {
    if (order) {
      setSelectedStatus(order.status);
    }
  }, [order, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(selectedStatus);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Truck className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">
              Mettre à jour le statut
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Commande:{" "}
                <span className="font-medium">{order?.orderNumber}</span>
              </p>
              <p className="text-sm text-gray-600">
                Client:{" "}
                <span className="font-medium">{order?.customer?.name}</span>
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Nouveau statut *
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="pending">En attente</option>
                <option value="processing">En traitement</option>
                <option value="shipped">Expédiée</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Notification automatique</p>
                  <p>
                    Le client sera notifié du changement de statut par email.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Mise à jour...</span>
                </div>
              ) : (
                "Mettre à jour le statut"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Add Order Dialog Component
function AddOrderDialog({
  isOpen = false,
  onClose,
  onSave,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    customer: "",
    email: "",
    date: new Date().toISOString().split("T")[0],
    status: "pending",
    total: "",
    items: "",
    shippingStatus: "En attente",
    address: "",
    paymentMethod: "Carte de crédit",
    trackingNumber: "",
  });

  const [orderItems, setOrderItems] = useState([
    { id: 1, name: "", quantity: 1, price: "" },
  ]);

  useEffect(() => {
    if (isOpen) {
      // Reset form when dialog opens
      setFormData({
        customer: "",
        email: "",
        date: new Date().toISOString().split("T")[0],
        status: "pending",
        total: "",
        items: "",
        shippingStatus: "En attente",
        address: "",
        paymentMethod: "Carte de crédit",
        trackingNumber: "",
      });
      setOrderItems([{ id: 1, name: "", quantity: 1, price: "" }]);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Calculate total from items
    const calculatedTotal = orderItems.reduce((sum, item) => {
      return (
        sum + (parseFloat(item.price) || 0) * (parseInt(item.quantity) || 0)
      );
    }, 0);

    // Calculate total items
    const totalItems = orderItems.reduce(
      (sum, item) => sum + (parseInt(item.quantity) || 0),
      0
    );

    const orderData = {
      ...formData,
      total: calculatedTotal,
      items: totalItems,
    };

    onSave(orderData, orderItems);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...orderItems];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };
    setOrderItems(updatedItems);
  };

  const addOrderItem = () => {
    setOrderItems((prev) => [
      ...prev,
      { id: prev.length + 1, name: "", quantity: 1, price: "" },
    ]);
  };

  const removeOrderItem = (index) => {
    if (orderItems.length > 1) {
      setOrderItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const calculateSubtotal = () => {
    return orderItems.reduce((sum, item) => {
      return (
        sum + (parseFloat(item.price) || 0) * (parseInt(item.quantity) || 0)
      );
    }, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">
              Nouvelle Commande
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Informations Client */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Informations Client
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Nom du Client *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.customer}
                    onChange={(e) => handleChange("customer", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nom complet du client"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="email@exemple.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Date de Commande *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Statut *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="pending">En attente</option>
                  <option value="processing">En traitement</option>
                  <option value="shipped">Expédiée</option>
                  <option value="completed">Terminée</option>
                </select>
              </div>
            </div>
          </div>

          {/* Articles de la commande */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                Articles Commandés
              </h3>
              <button
                type="button"
                onClick={addOrderItem}
                className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Package className="h-4 w-4" />
                <span>Ajouter un article</span>
              </button>
            </div>

            <div className="space-y-3">
              {orderItems.map((item, index) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-5">
                    <label className="text-sm font-medium text-gray-700">
                      Nom du produit
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        handleItemChange(index, "name", e.target.value)
                      }
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Nom du produit"
                      required
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-sm font-medium text-gray-700">
                      Quantité
                    </label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(index, "quantity", e.target.value)
                      }
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="1"
                      required
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-sm font-medium text-gray-700">
                      Prix unitaire
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        step="0.01"
                        value={item.price}
                        onChange={(e) =>
                          handleItemChange(index, "price", e.target.value)
                        }
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="0.00"
                        required
                      />
                    </div>
                  </div>
                  <div className="md:col-span-1">
                    {orderItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeOrderItem(index)}
                        className="w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer l'article"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Sous-total */}
            <div className="flex justify-end">
              <div className="bg-gray-50 rounded-lg p-4 min-w-[200px]">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total:</span>
                  <span className="font-medium text-gray-900">
                    ${calculateSubtotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Informations de livraison et paiement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Livraison</h3>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Statut de livraison *
                </label>
                <select
                  value={formData.shippingStatus}
                  onChange={(e) =>
                    handleChange("shippingStatus", e.target.value)
                  }
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="En attente">En attente</option>
                  <option value="Préparation">Préparation</option>
                  <option value="Expédié">Expédié</option>
                  <option value="Livré">Livré</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Numéro de suivi
                </label>
                <input
                  type="text"
                  value={formData.trackingNumber}
                  onChange={(e) =>
                    handleChange("trackingNumber", e.target.value)
                  }
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TRK-123456789"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Adresse de livraison *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Adresse complète de livraison..."
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Paiement</h3>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Méthode de paiement *
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    handleChange("paymentMethod", e.target.value)
                  }
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="Carte de crédit">Carte de crédit</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Virement bancaire">Virement bancaire</option>
                  <option value="À la livraison">À la livraison</option>
                </select>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Informations importantes</p>
                    <p>
                      La commande sera créée avec le statut sélectionné. Vous
                      pourrez modifier ces informations plus tard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Création...</span>
                </div>
              ) : (
                "Créer la Commande"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function OrdersManager() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    completed: 0,
    cancelled: 0,
    today: 0,
  });
  const [showAddOrder, setShowAddOrder] = useState(false);

  // États pour les dialogues
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showEditOrder, setShowEditOrder] = useState(false);
  const [showUpdateStatus, setShowUpdateStatus] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [actionType, setActionType] = useState(""); // "cancel", "delete", etc.
  const [isLoading, setIsLoading] = useState(false);

  // Fetch orders on component mount and when filters change
  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, [currentPage, itemsPerPage, selectedStatus, searchTerm]);

  // Function to fetch orders
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        ...(searchTerm && { search: searchTerm }),
        ...(selectedStatus !== "all" && { status: selectedStatus }),
      };

      const response = await orderApi.getOrders(params);
      setOrders(response.data.orders);
      setTotalOrders(response.data.pagination.total);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  // Function to fetch statistics
  const fetchStats = async () => {
    try {
      const response = await orderApi.getOrderStats();
      setStats(response.data.counts);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Terminée";
      case "pending":
        return "En attente";
      case "processing":
        return "En traitement";
      case "shipped":
        return "Expédiée";
      case "cancelled":
        return "Annulée";
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Handlers pour les dialogues
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleEditOrder = (order) => {
    setSelectedOrder(order);
    setShowEditOrder(true);
  };

  const handleUpdateStatus = (order) => {
    setSelectedOrder(order);
    setShowUpdateStatus(true);
  };

  const handleCancelOrder = (order) => {
    setSelectedOrder(order);
    setActionType("cancel");
    setShowConfirmDialog(true);
  };

  const handleDeleteOrder = (order) => {
    setSelectedOrder(order);
    setActionType("delete");
    setShowConfirmDialog(true);
  };

  // Update the EditOrderDialog onSubmit to use API
  const handleSaveOrder = async (formData) => {
    setIsLoading(true);
    try {
      const updateData = {
        status: formData.status,
        shippingStatus: formData.shippingStatus,
        trackingNumber: formData.trackingNumber,
        paymentMethod: formData.paymentMethod,
        customer: {
          address: formData.address,
        },
      };

      const response = await orderApi.updateOrder(
        selectedOrder._id,
        updateData
      );

      // Update the local state immediately
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === selectedOrder._id
            ? { ...order, ...response.data.order } // Use the response data
            : order
        )
      );

      // Refresh stats
      fetchStats();

      setShowEditOrder(false);
      setSelectedOrder(null);
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      // Show error message to user
      alert(
        "Erreur lors de la mise à jour: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Update the UpdateStatusDialog onSubmit to use API
  const handleUpdateOrderStatus = async (newStatus) => {
    setIsLoading(true);
    try {
      const response = await orderApi.updateOrderStatus(selectedOrder._id, {
        status: newStatus,
      });

      // Update local state
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === selectedOrder._id
            ? { ...order, ...response.data.order }
            : order
        )
      );

      fetchStats();
      setShowUpdateStatus(false);
      setSelectedOrder(null);
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
      alert("Erreur: " + (error.response?.data?.message || error.message));
    } finally {
      setIsLoading(false);
    }
  };

  // Update the ConfirmDialog onSubmit to use API
  const handleConfirmAction = async () => {
    setIsLoading(true);
    try {
      if (actionType === "cancel") {
        const response = await orderApi.updateOrderStatus(selectedOrder._id, {
          status: "cancelled",
          shippingStatus: "Annulé",
        });

        // Update local state for cancel
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === selectedOrder._id
              ? { ...order, ...response.data.order }
              : order
          )
        );
      } else if (actionType === "delete") {
        await orderApi.deleteOrder(selectedOrder._id);

        // Remove from local state for delete
        setOrders((prevOrders) =>
          prevOrders.filter((order) => order._id !== selectedOrder._id)
        );
        setTotalOrders((prev) => prev - 1);
      }

      fetchStats();
      setShowConfirmDialog(false);
      setSelectedOrder(null);
      setActionType("");
    } catch (error) {
      console.error("Erreur lors de l'action:", error);
      alert("Erreur: " + (error.response?.data?.message || error.message));
    } finally {
      setIsLoading(false);
    }
  };

  // Update the AddOrderDialog onSubmit to use API
  const handleAddOrder = async (orderData, orderItems) => {
    setIsLoading(true);
    try {
      const orderPayload = {
        customer: {
          name: orderData.customer,
          email: orderData.email,
          address: orderData.address,
        },
        items: orderItems.map((item) => ({
          name: item.name,
          quantity: parseInt(item.quantity),
          price: parseFloat(item.price),
        })),
        shippingCost: 0,
        tax: 0,
        paymentMethod: orderData.paymentMethod,
        notes: "",
        status: orderData.status,
        shippingStatus: orderData.shippingStatus,
        trackingNumber: orderData.trackingNumber || "",
      };

      const response = await orderApi.createOrder(orderPayload);

      // Add to local state and refresh
      setOrders((prevOrders) => [response.data.order, ...prevOrders]);
      setTotalOrders((prev) => prev + 1);
      fetchStats();

      setShowAddOrder(false);
      setCurrentPage(1);
    } catch (error) {
      console.error("Erreur lors de la création de la commande:", error);
      alert(
        "Erreur lors de la création de la commande: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setIsLoading(false);
    }
  };

  const getConfirmDialogConfig = () => {
    switch (actionType) {
      case "cancel":
        return {
          title: "Annuler la commande",
          message: `Êtes-vous sûr de vouloir annuler la commande ${selectedOrder?.orderNumber} ? Cette action ne peut pas être annulée.`,
          confirmText: "Annuler la commande",
          type: "warning",
        };
      case "delete":
        return {
          title: "Supprimer la commande",
          message: `Êtes-vous sûr de vouloir supprimer définitivement la commande ${selectedOrder?.orderNumber} ? Cette action est irréversible.`,
          confirmText: "Supprimer définitivement",
          type: "error",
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

  // Handle search
  const handleSearch = () => {
    setCurrentPage(1);
    fetchOrders();
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Commandes
          </h1>
          <p className="text-gray-600">
            Suivez et gérez toutes les commandes clients
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={fetchOrders}
            className="flex items-center space-x-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Actualiser</span>
          </button>
          <button
            onClick={() => setShowAddOrder(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvelle Commande</span>
          </button>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {stats.total || 0}
            </p>
            <p className="text-sm text-gray-600">Commandes Total</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {stats.pending || 0}
            </p>
            <p className="text-sm text-gray-600">En Attente</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {stats.processing || 0}
            </p>
            <p className="text-sm text-gray-600">En Traitement</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {stats.shipped || 0}
            </p>
            <p className="text-sm text-gray-600">Expédiées</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {stats.completed || 0}
            </p>
            <p className="text-sm text-gray-600">Terminées</p>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {stats.cancelled || 0}
            </p>
            <p className="text-sm text-gray-600">Annulées</p>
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
                placeholder="Rechercher par client, n° commande, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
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
                    setCurrentPage(1);
                  }}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="pending">En attente</option>
                  <option value="processing">En traitement</option>
                  <option value="shipped">Expédiée</option>
                  <option value="completed">Terminée</option>
                  <option value="cancelled">Annulée</option>
                </select>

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

                <button
                  onClick={handleSearch}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Rechercher
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tableau des Commandes */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Truck className="mr-2 h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Aperçu des Commandes
              </h2>
              <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {totalOrders} commande(s)
              </span>
            </div>
            <div className="text-sm text-gray-500">
              Page {currentPage} sur {totalPages} • {totalOrders} commandes
              total
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  N° Commande
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Articles
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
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
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-8 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                  </td>
                </tr>
              ) : orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">
                        {order.orderNumber}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <ShoppingCart className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {order.customer?.name}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {order.customer?.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {formatDate(order.orderDate)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {order.items?.reduce(
                            (sum, item) => sum + item.quantity,
                            0
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-gray-900 text-lg">
                        ${order.total?.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusText(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Voir détails"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleEditOrder(order)}
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(order)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Mettre à jour le statut"
                        >
                          <Truck className="h-4 w-4" />
                        </button>
                        {order.status !== "cancelled" &&
                          order.status !== "completed" && (
                            <button
                              onClick={() => handleCancelOrder(order)}
                              className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                              title="Annuler la commande"
                            >
                              <Package className="h-4 w-4" />
                            </button>
                          )}
                        {order.status === "cancelled" && (
                          <button
                            onClick={() => handleDeleteOrder(order)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer la commande"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">
                      Aucune commande trouvée
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Essayez de modifier vos critères de recherche
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Page {currentPage} sur {totalPages}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Première page"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>

                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-white hover:text-gray-900"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Page suivante"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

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

      {/* Métriques de performance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Commandes Aujourd'hui</p>
              <p className="text-2xl font-bold">{stats.today || 0}</p>
            </div>
            <Calendar className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">En Attente</p>
              <p className="text-2xl font-bold">{stats.pending || 0}</p>
            </div>
            <Package className="h-8 w-8 opacity-90" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Expédiées</p>
              <p className="text-2xl font-bold">{stats.shipped || 0}</p>
            </div>
            <Truck className="h-8 w-8 opacity-90" />
          </div>
        </div>
      </div>

      {/* Dialogues */}
      {selectedOrder && (
        <OrderDetailsDialog
          isOpen={showOrderDetails}
          onClose={() => {
            setShowOrderDetails(false);
            setSelectedOrder(null);
          }}
          order={selectedOrder}
        />
      )}

      <EditOrderDialog
        isOpen={showEditOrder}
        onClose={() => {
          setShowEditOrder(false);
          setSelectedOrder(null);
        }}
        onSave={handleSaveOrder}
        order={selectedOrder}
        isLoading={isLoading}
      />

      <UpdateStatusDialog
        isOpen={showUpdateStatus}
        onClose={() => {
          setShowUpdateStatus(false);
          setSelectedOrder(null);
        }}
        onUpdate={handleUpdateOrderStatus}
        order={selectedOrder}
        isLoading={isLoading}
      />

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setSelectedOrder(null);
          setActionType("");
        }}
        onConfirm={handleConfirmAction}
        isLoading={isLoading}
        {...getConfirmDialogConfig()}
      />

      <AddOrderDialog
        isOpen={showAddOrder}
        onClose={() => setShowAddOrder(false)}
        onSave={handleAddOrder}
        isLoading={isLoading}
      />
    </div>
  );
}
