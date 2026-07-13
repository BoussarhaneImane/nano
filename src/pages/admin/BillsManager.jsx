import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  User,
  Calendar,
  Phone,
  Mail,
  X,
  Download,
  ChevronRight,
  FileText,
  CheckCircle,
  AlertCircle,
  Users,
  Activity,
  Heart,
  Stethoscope,
  Upload,
  Brain,
} from "lucide-react";
import { ConfirmDialog } from "../../components/admin/dialogs";
import PatientDetailsDialog from "../models/PatientDetailsDialog";
import PatientDialog from "../models/PatientDialog";
import MRIAnalyzerUpload from "./AnalyzerUpload";
import {
  patientsData,
  getStatusColor,
  getStatusText,
  formatDate,
  generatePatientId,
} from "../models/patient";

export default function BillsManager() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [patients, setPatients] = useState(patientsData);

  // États pour les dialogues
  const [showPatientDetails, setShowPatientDetails] = useState(false);
  const [showPatientDialog, setShowPatientDialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showMRIAnalyzer, setShowMRIAnalyzer] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [actionType, setActionType] = useState(""); // "delete"
  const [isLoading, setIsLoading] = useState(false);

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "all" || patient.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const activePatients = patients.filter((p) => p.status === "active").length;
  const urgentPatients = patients.filter((p) => p.status === "urgent").length;
  const todayAppointments = patients.filter(
    (p) => p.nextAppointment && new Date(p.nextAppointment).toDateString() === new Date().toDateString()
  ).length;

  // Handlers pour les dialogues
  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowPatientDetails(true);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setShowPatientDialog(true);
  };

  const handleCreatePatient = () => {
    setSelectedPatient(null);
    setShowPatientDialog(true);
  };

  const handleDeletePatient = (patient) => {
    setSelectedPatient(patient);
    setActionType("delete");
    setShowConfirmDialog(true);
  };

  // Handler pour l'upload MRI
  const handleUploadMRI = (patient) => {
    setSelectedPatient(patient);
    setShowMRIAnalyzer(true);
  };

  const handleSavePatient = async (patientData) => {
    setIsLoading(true);
    try {
      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (selectedPatient) {
        // Mettre à jour le patient existant
        setPatients((prev) =>
          prev.map((patient) =>
            patient.id === selectedPatient.id ? { ...patient, ...patientData } : patient
          )
        );
      } else {
        // Ajouter un nouveau patient
        const newPatient = {
          ...patientData,
          id: String(patients.length + 1),
          patientId: generatePatientId(patients.length),
          lastVisit: null,
          nextAppointment: null,
        };
        setPatients((prev) => [newPatient, ...prev]);
      }

      setShowPatientDialog(false);
      setSelectedPatient(null);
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
        // Supprimer le patient
        setPatients((prev) => prev.filter((patient) => patient.id !== selectedPatient.id));
      }

      setShowConfirmDialog(false);
      setSelectedPatient(null);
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
          title: "Supprimer le patient",
          message: `Êtes-vous sûr de vouloir supprimer définitivement le dossier de ${selectedPatient?.fullName} ? Cette action est irréversible.`,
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

  return (
    <div className="space-y-6 bg-gray-950 min-h-screen lg:mt-28 p-6 rounded-lg">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#3dff0d]">Gestion des Patients</h1>
          <p className="text-gray-400">
            Gérez les dossiers médicaux, les rendez-vous et le suivi des patients
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-300 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-colors">
            <Download className="h-4 w-4" />
            <span>Exporter</span>
          </button>
          {/* Bouton pour l'analyse MRI générale */}
        
          <button
            onClick={handleCreatePatient}
            className="flex items-center space-x-2 px-4 py-2 bg-[#3dff0d] text-gray-900 font-bold rounded-xl hover:bg-[#35e600] focus:outline-none focus:ring-2 focus:ring-[#3dff0d] transition-all duration-200 shadow-lg shadow-[#3dff0d]/20"
          >
            <Plus className="h-4 w-4" />
            <span>Ajouter un Patient</span>
          </button>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Total Patients</p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {patients.length}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <Users className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Patients Actifs</p>
              <p className="text-2xl font-bold text-blue-400">
                {activePatients}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <Activity className="h-6 w-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Cas Urgents</p>
              <p className="text-2xl font-bold text-red-400">
                {urgentPatients}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <AlertCircle className="h-6 w-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">RDV Aujourd'hui</p>
              <p className="text-2xl font-bold text-[#3dff0d]">
                {todayAppointments}
              </p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
              <Calendar className="h-6 w-6 text-[#3dff0d]" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-100">
              Filtres et Recherche
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filtres</span>
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                placeholder="Rechercher par nom, ID, email, téléphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d] placeholder-gray-500 transition-all duration-200"
              />
            </div>

            {showFilters && (
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#3dff0d] focus:border-[#3dff0d]"
                >
                  <option value="all" className="bg-gray-900">Tous les statuts</option>
                  <option value="active" className="bg-gray-900">Actif</option>
                  <option value="inactive" className="bg-gray-900">Inactif</option>
                  <option value="urgent" className="bg-gray-900">Urgent</option>
                  <option value="follow-up" className="bg-gray-900">Suivi nécessaire</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tableau des Patients */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center">
            <User className="mr-2 h-5 w-5 text-[#3dff0d]" />
            <h2 className="text-lg font-semibold text-gray-100">
              Liste des Patients
            </h2>
            <span className="ml-2 px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
              {filteredPatients.length} patient(s)
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800 border-b border-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  ID Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Informations Médicales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Dernière Visite
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-900 divide-y divide-gray-800">
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-mono text-sm text-[#3dff0d]">
                      {patient.patientId}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                        <User className="h-5 w-5 text-[#3dff0d]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-100">
                          {patient.fullName}
                        </p>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <span>{patient.age} ans</span>
                          <span>•</span>
                          <span>{patient.gender === "male" ? "Homme" : "Femme"}</span>
                          <span>•</span>
                          <span>{patient.bloodType}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-300 flex items-center">
                        <Mail className="h-3 w-3 mr-2 text-gray-500" />
                        {patient.email}
                      </p>
                      <p className="text-sm text-gray-300 flex items-center">
                        <Phone className="h-3 w-3 mr-2 text-gray-500" />
                        {patient.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-400">
                        Historique: {patient.medicalHistory.length} condition(s)
                      </p>
                      <p className="text-xs text-gray-400">
                        Médicaments: {patient.currentMedications.length}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-400">
                      {formatDate(patient.lastVisit)}
                    </div>
                    {patient.nextAppointment && (
                      <div className="text-xs text-[#3dff0d] mt-1">
                        <Calendar className="h-3 w-3 inline mr-1" />
                        Prochain: {formatDate(patient.nextAppointment)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                        patient.status
                      )}`}
                    >
                      {getStatusText(patient.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleViewPatient(patient)}
                        className="p-2 text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
                        title="Voir le dossier"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditPatient(patient)}
                        className="p-2 text-gray-400 hover:text-[#3dff0d] hover:bg-gray-800 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      {/* Bouton d'upload MRI pour chaque patient */}
                      <button
                        onClick={() => handleUploadMRI(patient)}
                        className="p-2 text-yellow-400 hover:bg-gray-800 rounded-lg transition-colors"
                        title="Analyser MRI"
                      >
                        <Upload className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePatient(patient)}
                        className="p-2 text-red-400 hover:bg-gray-800 rounded-lg transition-colors"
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

          {filteredPatients.length === 0 && (
            <div className="text-center py-12">
              <User className="h-12 w-12 text-gray-800 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">Aucun patient trouvé</p>
              <p className="text-gray-500 text-sm mt-1">
                Essayez de modifier vos critères de recherche
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Résumé */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-100">
              Statistiques du Mois
            </h3>
            <p className="text-gray-400">
              Performances du service médical pour Janvier 2024
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[#3dff0d]">
              {patients.filter(p => p.lastVisit && new Date(p.lastVisit).getMonth() === new Date().getMonth()).length}
            </p>
            <p className="text-sm text-gray-400">Consultations ce mois</p>
          </div>
        </div>
      </div>

      {/* Dialogues */}
      <PatientDetailsDialog
        isOpen={showPatientDetails}
        onClose={() => {
          setShowPatientDetails(false);
          setSelectedPatient(null);
        }}
        patient={selectedPatient}
      />

      <PatientDialog
        isOpen={showPatientDialog}
        onClose={() => {
          setShowPatientDialog(false);
          setSelectedPatient(null);
        }}
        onSave={handleSavePatient}
        patient={selectedPatient}
        isLoading={isLoading}
      />

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setSelectedPatient(null);
          setActionType("");
        }}
        onConfirm={handleConfirmAction}
        isLoading={isLoading}
        {...getConfirmDialogConfig()}
      />

      {/* Dialogue pour l'analyse MRI */}
      {showMRIAnalyzer && (
        <MRIAnalyzerUpload
          onClose={() => {
            setShowMRIAnalyzer(false);
            setSelectedPatient(null);
          }}
          patient={selectedPatient}
        />
      )}
    </div>
  );
}