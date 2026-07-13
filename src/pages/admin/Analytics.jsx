import React from 'react';
import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  DollarSign,
  ShoppingCart,
  Download,
} from "lucide-react";

const analyticsData = {
  revenue: { current: 45680, previous: 42350, change: 7.9 },
  orders: { current: 1234, previous: 1156, change: 6.7 },
  customers: { current: 892, previous: 834, change: 7.0 },
  products: { current: 156, previous: 148, change: 5.4 },
};

const salesData = [
  { month: "Jan", sales: 12000, orders: 89 },
  { month: "Fév", sales: 15200, orders: 112 },
  { month: "Mar", sales: 18500, orders: 134 },
  { month: "Avr", sales: 22300, orders: 156 },
  { month: "Mai", sales: 28900, orders: 203 },
  { month: "Juin", sales: 31500, orders: 234 },
];

const topProducts = [
  { name: "Casque Audio Sans Fil", sales: 234, revenue: 18720 },
  { name: "Étui Smartphone", sales: 189, revenue: 3781 },
  { name: "Câble USB", sales: 156, revenue: 2028 },
  { name: "Enceinte Bluetooth", sales: 98, revenue: 14702 },
  { name: "Protège-Écran", sales: 87, revenue: 1740 },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("30d");

  const formatChange = (change) => {
    const isPositive = change > 0;
    return (
      <div
        className={`flex items-center space-x-1 ${
          isPositive ? "text-green-600" : "text-red-600"
        }`}
      >
        {isPositive ? (
          <TrendingUp className="h-4 w-4" />
        ) : (
          <TrendingDown className="h-4 w-4" />
        )}
        <span className="text-sm font-medium">
          {isPositive ? "+" : ""}
          {change.toFixed(1)}%
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6 bg-black min-h-screen">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#3dff0d]">Analytiques</h1>
          <p className="text-gray-300">
            Suivez vos performances commerciales et insights
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {/* Sélecteur de période */}
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="appearance-none bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 pr-8 text-sm text-[#3dff0d] focus:outline-none focus:ring-2 focus:ring-[#3dff0d]/40 focus:border-[#3dff0d] placeholder:text-gray-400"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
              <option value="1y">L'année dernière</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-[#3dff0d] bg-gray-900 border border-gray-700 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3dff0d]/40 transition-colors">
            <Download className="h-4 w-4" />
            <span>Exporter le rapport</span>
          </button>
        </div>
      </div>

      {/* Métriques clés */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenu Total */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-300">Revenu Total</p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                ${analyticsData.revenue.current.toLocaleString()}
              </p>
              {formatChange(analyticsData.revenue.change)}
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <DollarSign className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>

        {/* Commandes Total */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-300">
                Commandes Total
              </p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {analyticsData.orders.current.toLocaleString()}
              </p>
              {formatChange(analyticsData.orders.change)}
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>

        {/* Clients Total */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-300">Clients Total</p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {analyticsData.customers.current.toLocaleString()}
              </p>
              {formatChange(analyticsData.customers.change)}
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <Users className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>

        {/* Produits Total */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-300">
                Produits Total
              </p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {analyticsData.products.current.toLocaleString()}
              </p>
              {formatChange(analyticsData.products.change)}
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <Package className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Aperçu des Ventes */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5 text-[#3dff0d]" />
              <h2 className="text-lg font-semibold text-[#3dff0d]">
                Aperçu des Ventes
              </h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {salesData.map((item) => (
                <div
                  key={item.month}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <span className="text-sm font-medium text-gray-300 w-8">
                      {item.month}
                    </span>
                    <div className="flex-1 bg-gray-800 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-[#3dff0d] to-gray-700 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${(item.sales / 35000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right min-w-20">
                    <p className="text-sm font-medium text-[#3dff0d]">
                      ${item.sales.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.orders} commandes
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Produits les Plus Vendus */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-lg font-semibold text-[#3dff0d]">
              Produits les Plus Vendus
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-[#3dff0d] bg-gray-800`}
                    >
                      #{index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-[#3dff0d]">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-400">
                        {product.sales} vendus
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-[#3dff0d]">
                    ${product.revenue.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques supplémentaires */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900 rounded-xl p-6 text-[#3dff0d] border border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Taux de Conversion</p>
              <p className="text-2xl font-bold">3.2%</p>
            </div>
            <TrendingUp className="h-8 w-8 opacity-90 text-[#3dff0d]" />
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 text-[#3dff0d] border border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Panier Moyen</p>
              <p className="text-2xl font-bold">$142.50</p>
            </div>
            <ShoppingCart className="h-8 w-8 opacity-90 text-[#3dff0d]" />
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 text-[#3dff0d] border border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Clients Actifs</p>
              <p className="text-2xl font-bold">89%</p>
            </div>
            <Users className="h-8 w-8 opacity-90 text-[#3dff0d]" />
          </div>
        </div>
      </div>
    </div>
  );
}
