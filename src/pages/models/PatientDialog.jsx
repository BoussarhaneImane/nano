import React, { useState, useEffect } from "react";
import {
  User,
  X,
  Mail,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import {
  BLOOD_TYPES,
  GENDER_OPTIONS,
  STATUS_OPTIONS,
  calculateAge,
} from "./patient";

export default function PatientDialog({
  isOpen = false,
  onClose,
  onSave,
  patient = null,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodType: "",
    address: "",
    emergencyContact: "",
    status: "active",
    medicalHistory: [""],
    currentMedications: [""],
    notes: "",
  });

  useEffect(() => {
    if (patient) {
      setFormData({
        fullName: patient.fullName || "",
        email: patient.email || "",
        phone: patient.phone || "",
        dateOfBirth: patient.dateOfBirth || "",
        gender: patient.gender || "",
        bloodType: patient.bloodType || "",
        address: patient.address || "",
        emergencyContact: patient.emergencyContact || "",
        status: patient.status || "active",
        medicalHistory: patient.medicalHistory.length > 0 ? patient.medicalHistory : [""],
        currentMedications: patient.currentMedications.length > 0 ? patient.currentMedications : [""],
        notes: patient.notes || "",
      });
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        bloodType: "",
        address: "",
        emergencyContact: "",
        status: "active",
        medicalHistory: [""],
        currentMedications: [""],
        notes: "",
      });
    }
  }, [patient, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const age = formData.dateOfBirth ? calculateAge(formData.dateOfBirth) : 0;

    const patientData = {
      ...formData,
      age: age,
      medicalHistory: formData.medicalHistory.filter(item => item.trim() !== ""),
      currentMedications: formData.currentMedications.filter(item => item.trim() !== ""),
    };

    onSave(patientData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleArrayChange = (field, index, value) => {
    const updatedArray = [...formData[field]];
    updatedArray[index] = value;
    setFormData((prev) => ({
      ...prev,
      [field]: updatedArray,
    }));
  };

  const addArrayItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  };

  const removeArrayItem = (field, index) => {
    if (formData[field].length > 1) {
      const updatedArray = formData[field].filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        [field]: updatedArray,
      }));
    }
  };

  if (!isOpen) return null;

  return (
  <div className="fixed inset-0 bg-black/50  backdrop-brightness-50  min-h-screen   flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <User className="h-6 w-6 text-[#3dff0d]" />
            <h2 className="text-xl font-semibold text-gray-100">
              {patient ? "Modifier le Patient" : "Ajouter un Nouveau Patient"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Informations personnelles */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-100">
              Informations Personnelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Nom complet *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                  placeholder="Prénom et Nom"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Date de naissance *
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Genre *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleChange("gender", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                  required
                >
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value} className="bg-gray-900">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Groupe sanguin
                </label>
                <select
                  value={formData.bloodType}
                  onChange={(e) => handleChange("bloodType", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                >
                  {BLOOD_TYPES.map((type) => (
                    <option key={type.value} value={type.value} className="bg-gray-900">
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-100">
              Informations de Contact
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                    placeholder="email@exemple.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Téléphone *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                    placeholder="+33 1 23 45 67 89"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Adresse
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                  placeholder="Adresse complète"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Contact d'urgence *
                </label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => handleChange("emergencyContact", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                  placeholder="Nom et téléphone"
                  required
                />
              </div>
            </div>
          </div>

          {/* Historique médical */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-100">
                Historique Médical
              </h3>
              <button
                type="button"
                onClick={() => addArrayItem("medicalHistory")}
                className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Ajouter une condition</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.medicalHistory.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleArrayChange("medicalHistory", index, e.target.value)}
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                    placeholder="Ex: Diabète, Hypertension, Allergie..."
                  />
                  {formData.medicalHistory.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("medicalHistory", index)}
                      className="p-2 text-red-500 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Médicaments actuels */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-100">
                Médicaments Actuels
              </h3>
              <button
                type="button"
                onClick={() => addArrayItem("currentMedications")}
                className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Ajouter un médicament</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.currentMedications.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleArrayChange("currentMedications", index, e.target.value)}
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
                    placeholder="Ex: Médicament A, Posologie..."
                  />
                  {formData.currentMedications.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("currentMedications", index)}
                      className="p-2 text-red-500 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Statut et notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                Statut *
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                required
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value} className="bg-gray-900">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500"
              placeholder="Notes supplémentaires sur le patient..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-[#3dff0d] text-gray-900 font-bold rounded-lg hover:bg-[#35e600] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                  <span>Enregistrement...</span>
                </div>
              ) : patient ? (
                "Modifier le Patient"
              ) : (
                "Ajouter le Patient"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}