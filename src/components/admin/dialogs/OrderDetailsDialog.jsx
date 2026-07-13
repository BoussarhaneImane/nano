import {
  X,
  Package,
  User,
  Calendar,
  DollarSign,
  Truck,
  Mail,
  MapPin,
  CreditCard,
  Info,
  Download,
} from "lucide-react";
import React from 'react';
import { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export function OrderDetailsDialog({ isOpen = false, onClose, order = null }) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const pdfRef = useRef(null);

  if (!isOpen || !order) return null;

  // Calculate totals from actual order items
  const subtotal =
    order.items?.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
      0
    ) || 0;

  const shipping = order.shippingCost || 0;
  const tax = order.tax || 0;
  const total = order.total || subtotal + shipping + tax;

  // Get total items count
  const totalItems =
    order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;

  // Helper function to format status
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

  // Helper function for status color
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Function to generate PDF invoice
  const generatePDF = async () => {
    if (!pdfRef.current) return;

    setIsGeneratingPDF(true);
    try {
      const canvas = await html2canvas(pdfRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add new pages if content is too long
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the PDF
      pdf.save(`Facture-${order.orderNumber || order._id}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Erreur lors de la génération du PDF. Veuillez réessayer.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Function to generate a more structured PDF (alternative method)
  const generateStructuredPDF = () => {
    setIsGeneratingPDF(true);
    try {
      const doc = new jsPDF();

      // Header
      doc.setFontSize(20);
      doc.setTextColor(40, 53, 147);
      doc.text("FACTURE", 105, 20, { align: "center" });

      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      // Company Info
      doc.text("Votre Entreprise", 20, 35);
      doc.text("123 Rue du Commerce", 20, 40);
      doc.text("75001 Paris, France", 20, 45);
      doc.text("Tél: 01 23 45 67 89", 20, 50);
      doc.text("contact@entreprise.com", 20, 55);

      // Invoice Details
      doc.text(
        `Facture N°: ${order.orderNumber || `CMD-${order._id?.slice(-8)}`}`,
        140,
        35
      );
      doc.text(`Date: ${new Date().toLocaleDateString("fr-FR")}`, 140, 40);
      doc.text(
        `Date Commande: ${new Date(order.orderDate).toLocaleDateString(
          "fr-FR"
        )}`,
        140,
        45
      );
      doc.text(`Statut: ${getStatusText(order.status)}`, 140, 50);

      // Client Info
      doc.setFontSize(12);
      doc.text("Client:", 20, 70);
      doc.setFontSize(10);
      doc.text(`Nom: ${order.customer?.name || "N/A"}`, 20, 77);
      doc.text(`Email: ${order.customer?.email || "N/A"}`, 20, 82);
      doc.text(`Adresse: ${order.customer?.address || "N/A"}`, 20, 87);

      // Table Header
      doc.setFillColor(241, 245, 249);
      doc.rect(20, 105, 170, 8, "F");
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text("Produit", 22, 110);
      doc.text("Qté", 100, 110);
      doc.text("Prix Unitaire", 120, 110);
      doc.text("Total", 160, 110);

      let yPosition = 120;

      // Table Rows
      if (order.items && order.items.length > 0) {
        order.items.forEach((item, index) => {
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }

          const itemTotal = (item.price || 0) * (item.quantity || 1);
          doc.text(item.name || `Article ${index + 1}`, 22, yPosition);
          doc.text((item.quantity || 1).toString(), 100, yPosition);
          doc.text(`${(item.price || 0).toFixed(2)}DH`, 120, yPosition);
          doc.text(`${itemTotal.toFixed(2)}DH`, 160, yPosition);
          yPosition += 10;
        });
      } else {
        doc.text("Aucun article", 22, yPosition);
        yPosition += 10;
      }

      // Totals
      yPosition = Math.max(yPosition, 250);
      doc.text("Sous-total:", 120, yPosition);
      doc.text(`${subtotal.toFixed(2)}DH`, 160, yPosition);

      doc.text("Livraison:", 120, yPosition + 8);
      doc.text(`${shipping.toFixed(2)}DH`, 160, yPosition + 8);

      doc.text("Taxes:", 120, yPosition + 16);
      doc.text(`${tax.toFixed(2)}DH`, 160, yPosition + 16);

      doc.setFontSize(12);
      doc.setFont(undefined, "bold");
      doc.text("Total:", 120, yPosition + 26);
      doc.text(`${total.toFixed(2)}DH`, 160, yPosition + 26);

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text("Merci pour votre confiance !", 105, 285, { align: "center" });
      doc.text(
        "Pour toute question, contactez-nous au 01 23 45 67 89",
        105,
        290,
        { align: "center" }
      );

      // Save PDF
      doc.save(`Facture-${order.orderNumber || order._id}.pdf`);
    } catch (error) {
      console.error("Error generating structured PDF:", error);
      alert("Erreur lors de la génération du PDF.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Function to generate delivery note (bon de commande)
  const generateDeliveryNote = () => {
    setIsGeneratingPDF(true);
    try {
      const doc = new jsPDF();

      // Header
      doc.setFontSize(20);
      doc.setTextColor(40, 53, 147);
      doc.text("BON DE COMMANDE", 105, 20, { align: "center" });

      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      // Order Details
      doc.text(
        `Numéro Commande: ${
          order.orderNumber || `CMD-${order._id?.slice(-8)}`
        }`,
        20,
        35
      );
      doc.text(`Date: ${new Date().toLocaleDateString("fr-FR")}`, 20, 40);
      doc.text(`Statut Livraison: ${order.shippingStatus || "N/A"}`, 20, 45);
      doc.text(`Numéro Suivi: ${order.trackingNumber || "N/A"}`, 20, 50);

      // Client Info
      doc.setFontSize(12);
      doc.text("Client:", 20, 65);
      doc.setFontSize(10);
      doc.text(`Nom: ${order.customer?.name || "N/A"}`, 20, 72);
      doc.text(`Adresse: ${order.customer?.address || "N/A"}`, 20, 77);

      // Items List
      doc.setFillColor(241, 245, 249);
      doc.rect(20, 90, 170, 8, "F");
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text("Article", 22, 95);
      doc.text("Quantité", 100, 95);
      doc.text("Statut", 140, 95);

      let yPosition = 105;

      if (order.items && order.items.length > 0) {
        order.items.forEach((item, index) => {
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }

          doc.text(item.name || `Article ${index + 1}`, 22, yPosition);
          doc.text((item.quantity || 1).toString(), 100, yPosition);
          doc.text("À livrer", 140, yPosition);
          yPosition += 10;
        });
      }

      // Delivery Instructions
      yPosition = Math.max(yPosition, 230);
      doc.setFontSize(12);
      doc.text("Instructions de Livraison:", 20, yPosition);
      doc.setFontSize(10);
      doc.text(
        "• Vérifier l'état des articles avant livraison",
        22,
        yPosition + 8
      );
      doc.text("• Obtenir signature du client", 22, yPosition + 16);
      doc.text("• Respecter les horaires de livraison", 22, yPosition + 24);

      // Signature
      yPosition += 50;
      doc.text("Signature du livreur: ________________________", 20, yPosition);
      doc.text("Signature du client: ________________________", 120, yPosition);

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text("Document à conserver pour suivi de livraison", 105, 285, {
        align: "center",
      });

      // Save PDF
      doc.save(`Bon-Commande-${order.orderNumber || order._id}.pdf`);
    } catch (error) {
      console.error("Error generating delivery note:", error);
      alert("Erreur lors de la génération du bon de commande.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      {/* Hidden div for PDF generation */}
      <div ref={pdfRef} className="hidden">
        <div className="p-8 bg-white max-w-4xl">
          {/* PDF Header */}
          <div className="border-b border-gray-300 pb-6 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-blue-900">FACTURE</h1>
                <div className="mt-4">
                  <p className="font-semibold">Votre Entreprise</p>
                  <p className="text-sm text-gray-600">123 Rue du Commerce</p>
                  <p className="text-sm text-gray-600">75001 Paris, France</p>
                  <p className="text-sm text-gray-600">
                    contact@entreprise.com
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">
                  {order.orderNumber || `CMD-${order._id?.slice(-8)}`}
                </p>
                <p className="text-sm text-gray-600">
                  Date: {new Date().toLocaleDateString("fr-FR")}
                </p>
                <p className="text-sm text-gray-600">
                  Date Commande:{" "}
                  {new Date(order.orderDate).toLocaleDateString("fr-FR")}
                </p>
                <p className="text-sm text-gray-600">
                  Statut: {getStatusText(order.status)}
                </p>
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Client</h2>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="font-medium">{order.customer?.name || "N/A"}</p>
                <p className="text-gray-600">
                  {order.customer?.email || "N/A"}
                </p>
                <p className="text-gray-600">
                  {order.customer?.address || "Adresse non spécifiée"}
                </p>
              </div>
              <div>
                <p>
                  <span className="font-medium">Méthode Paiement:</span>{" "}
                  {order.paymentMethod || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Statut Livraison:</span>{" "}
                  {order.shippingStatus || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Numéro Suivi:</span>{" "}
                  {order.trackingNumber || "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Order Items Table */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Articles Commandés</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left">
                    Produit
                  </th>
                  <th className="border border-gray-300 p-3 text-left">Qté</th>
                  <th className="border border-gray-300 p-3 text-left">
                    Prix Unitaire
                  </th>
                  <th className="border border-gray-300 p-3 text-left">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items && order.items.length > 0 ? (
                  order.items.map((item, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 p-3">
                        {item.name || `Article ${index + 1}`}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {item.quantity || 1}
                      </td>
                      <td className="border border-gray-300 p-3">
                        ${(item.price || 0).toFixed(2)}
                      </td>
                      <td className="border border-gray-300 p-3">
                        ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="border border-gray-300 p-3 text-center"
                    >
                      Aucun article
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64">
              <div className="flex justify-between mb-2">
                <span>Sous-total:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Livraison:</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Taxes:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-300 pt-2">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-300 text-center text-gray-500 text-sm">
            <p>Merci pour votre confiance !</p>
            <p>Pour toute question, contactez-nous au 01 23 45 67 89</p>
          </div>
        </div>
      </div>

      {/* Main Dialog */}
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Package className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Détails de la Commande
              </h2>
              <p className="text-sm text-gray-500">
                {order.orderNumber || `CMD-${order._id?.slice(-8)}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Informations client */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Informations Client
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {order.customer?.name || "N/A"}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <Mail className="h-3 w-3 mr-1" />
                      {order.customer?.email || "N/A"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-900">Date de commande</p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.orderDate).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Livraison & Statut
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Statut de la commande
                  </span>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {getStatusText(order.status)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Statut de livraison
                  </span>
                  <span className="text-sm text-gray-900">
                    {order.shippingStatus || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Numéro de suivi</span>
                  <span className="text-sm text-blue-600">
                    {order.trackingNumber || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Méthode de paiement
                  </span>
                  <div className="flex items-center">
                    <CreditCard className="h-3 w-3 mr-1 text-gray-400" />
                    <span className="text-sm text-gray-900">
                      {order.paymentMethod || "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Articles de la commande */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Articles Commandés ({totalItems} articles)
            </h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Produit
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Quantité
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Prix Unitaire
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, index) => (
                      <tr key={item._id || index}>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Package className="h-5 w-5 text-gray-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.name || `Article ${index + 1}`}
                              </p>
                              <p className="text-sm text-gray-500">
                                SKU: {item.sku || `PROD-${index + 1}`}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-900">
                          {item.quantity || 1}
                        </td>
                        <td className="px-4 py-3 text-gray-900">
                          ${(item.price || 0).toFixed(2)}
                        </td>
                        <td className="px-4 py-3 font-medium text-gray-900">
                          $
                          {((item.price || 0) * (item.quantity || 1)).toFixed(
                            2
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-3 text-center text-gray-500"
                      >
                        Aucun article trouvé
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Résumé de la commande */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Adresse de Livraison
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {order.customer?.name || "N/A"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.customer?.address || "Adresse non spécifiée"}
                    </p>
                    {order.notes && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-blue-800">
                            <span className="font-medium">Note:</span>{" "}
                            {order.notes}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Résumé</h3>
              <div className="space-y-2 bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Sous-total ({totalItems} articles)
                  </span>
                  <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Livraison</span>
                  <span className="text-gray-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes</span>
                  <span className="text-gray-900">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-medium border-t border-gray-200 pt-2">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Updated Footer with PDF Export Options */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0 p-6 border-t border-gray-200">
          <div className="flex space-x-2">
            <button
              onClick={generateStructuredPDF}
              disabled={isGeneratingPDF}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              <span>
                {isGeneratingPDF ? "Génération..." : "Télécharger Facture"}
              </span>
            </button>

            <button
              onClick={generateDeliveryNote}
              disabled={isGeneratingPDF}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors disabled:opacity-50"
            >
              <Truck className="h-4 w-4" />
              <span>Bon de Commande</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
