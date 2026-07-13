import React, { useEffect } from "react";
import {
  User,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Activity,
  X,
  FileText,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { formatDate } from "./patient";

export default function PatientDetailsDialog({ isOpen = false, onClose, patient = null }) {
  if (!isOpen || !patient) return null;

useEffect(() => {
  if (isOpen) {
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }
}, [isOpen]);

  return (
    <div className="fixed inset-0 bg-black/50  backdrop-brightness-50 min-h-screen  flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <User className="h-6 w-6 text-[#3dff0d]" />
            <div>
              <h2 className="text-xl font-semibold text-gray-100">
                Dossier Médical
              </h2>
              <p className="text-sm text-gray-400">{patient.fullName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto flex-grow">
          {/* Informations personnelles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-100 mb-4">
                Informations Personnelles
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Nom complet</p>
                    <p className="font-medium text-gray-100 truncate">{patient.fullName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Date de naissance & Âge</p>
                    <p className="font-medium text-gray-100">
                      {formatDate(patient.dateOfBirth)} ({patient.age} ans)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Activity className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Sexe & Groupe sanguin</p>
                    <p className="font-medium text-gray-100">
                      {patient.gender === "male" ? "Homme" : "Femme"} • {patient.bloodType}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-100 mb-4">
                Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-medium text-gray-100 truncate">{patient.email}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Téléphone</p>
                    <p className="font-medium text-gray-100">{patient.phone}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-[#3dff0d]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Adresse</p>
                    <p className="font-medium text-gray-100 break-words">{patient.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact d'urgence */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-gray-100">Contact d'urgence</p>
                <p className="text-sm text-gray-300 break-words">{patient.emergencyContact}</p>
              </div>
            </div>
          </div>

          {/* Historique médical */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-100">
              Historique Médical
            </h3>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              {patient.medicalHistory.length > 0 ? (
                <ul className="space-y-2">
                  {patient.medicalHistory.map((condition, index) => (
                    <li key={index} className="flex items-center space-x-2 text-gray-300">
                      <ChevronRight className="h-4 w-4 text-[#3dff0d] flex-shrink-0" />
                      <span className="break-words">{condition}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400 italic">Aucun historique médical enregistré</p>
              )}
            </div>
          </div>

          {/* Médicaments actuels */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-100">
              Médicaments Actuels
            </h3>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              {patient.currentMedications.length > 0 ? (
                <ul className="space-y-2">
                  {patient.currentMedications.map((medication, index) => (
                    <li key={index} className="flex items-center space-x-2 text-gray-300">
                      <ChevronRight className="h-4 w-4 text-[#3dff0d] flex-shrink-0" />
                      <span className="break-words">{medication}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400 italic">Aucun médicament en cours</p>
              )}
            </div>
          </div>

          {/* Notes et rendez-vous */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-100">Notes</h3>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-gray-300 break-words">{patient.notes}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-100">Rendez-vous</h3>
              <div className="space-y-3">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-400">Dernière visite</p>
                  <p className="font-medium text-gray-100">
                    {patient.lastVisit ? formatDate(patient.lastVisit) : "Non renseignée"}
                  </p>
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-400">Prochain rendez-vous</p>
                  <p className={`font-medium ${patient.nextAppointment ? "text-[#3dff0d]" : "text-gray-400"}`}>
                    {patient.nextAppointment 
                      ? formatDate(patient.nextAppointment)
                      : "Non programmé"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-800 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors"
          >
            Fermer
          </button>
          <button className="px-4 py-2 bg-[#3dff0d] text-gray-900 font-bold rounded-lg hover:bg-[#35e600] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors">
            <FileText className="h-4 w-4 mr-2 inline" />
            Générer Rapport
          </button>
        </div>
      </div>
    </div>
  );
}