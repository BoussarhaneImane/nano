// models/patient.js
export const patientsData = [
  {
    id: "1",
    patientId: "PAT-2024-001",
    fullName: "Jean Martin",
    email: "jean.martin@example.com",
    phone: "+33 1 23 45 67 89",
    dateOfBirth: "1985-06-15",
    age: 38,
    gender: "male",
    bloodType: "A+",
    address: "123 Rue de l'Example, 75001 Paris, France",
    emergencyContact: "Marie Martin - +33 6 12 34 56 78",
    lastVisit: "2024-01-15",
    nextAppointment: "2024-02-15",
    status: "active",
    medicalHistory: ["Hypertension", "Allergie aux pénicillines"],
    currentMedications: ["Médicament A", "Médicament B"],
    notes: "Patient régulier, bon suivi du traitement",
  },
  {
    id: "2",
    patientId: "PAT-2024-002",
    fullName: "Marie Dubois",
    email: "marie.dubois@example.com",
    phone: "+33 4 56 78 90 12",
    dateOfBirth: "1992-03-22",
    age: 31,
    gender: "female",
    bloodType: "O-",
    address: "456 Avenue Principale, 69002 Lyon, France",
    emergencyContact: "Pierre Dubois - +33 6 23 45 67 89",
    lastVisit: "2024-01-12",
    nextAppointment: null,
    status: "active",
    medicalHistory: ["Asthme", "Diabète type 2"],
    currentMedications: ["Insuline", "Ventoline"],
    notes: "Nécessite un suivi régulier",
  },
  {
    id: "3",
    patientId: "PAT-2024-003",
    fullName: "Pierre Lambert",
    email: "pierre.lambert@example.com",
    phone: "+33 2 34 56 78 90",
    dateOfBirth: "1978-11-30",
    age: 45,
    gender: "male",
    bloodType: "B+",
    address: "789 Boulevard Central, 13001 Marseille, France",
    emergencyContact: "Sophie Lambert - +33 6 34 56 78 90",
    lastVisit: "2023-12-10",
    nextAppointment: "2024-03-10",
    status: "inactive",
    medicalHistory: ["Chirurgie cardiaque (2019)"],
    currentMedications: ["Anticoagulant", "Bêta-bloquant"],
    notes: "Ancien patient, retour prévu",
  },
  {
    id: "4",
    patientId: "PAT-2024-004",
    fullName: "Sophie Moreau",
    email: "sophie.moreau@example.com",
    phone: "+33 5 67 89 01 23",
    dateOfBirth: "1995-08-17",
    age: 28,
    gender: "female",
    bloodType: "AB+",
    address: "321 Rue du Commerce, 31000 Toulouse, France",
    emergencyContact: "Thomas Moreau - +33 6 45 67 89 01",
    lastVisit: "2024-01-14",
    nextAppointment: "2024-01-28",
    status: "active",
    medicalHistory: [],
    currentMedications: [],
    notes: "Nouveau patient, première consultation réussie",
  },
  {
    id: "5",
    patientId: "PAT-2024-005",
    fullName: "Thomas Bernard",
    email: "thomas.bernard@example.com",
    phone: "+33 3 45 67 89 01",
    dateOfBirth: "1980-02-14",
    age: 43,
    gender: "male",
    bloodType: "A-",
    address: "654 Place du Marché, 59000 Lille, France",
    emergencyContact: "Julie Bernard - +33 6 56 78 90 12",
    lastVisit: "2024-01-08",
    nextAppointment: null,
    status: "urgent",
    medicalHistory: ["Cancer (en rémission)", "Hypertension"],
    currentMedications: ["Chimiothérapie", "Antihypertenseur"],
    notes: "Cas nécessitant une attention particulière",
  },
];

// Types de statuts disponibles
export const STATUS_TYPES = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  URGENT: "urgent",
  FOLLOW_UP: "follow-up",
};

// Options pour les sélecteurs
export const BLOOD_TYPES = [
  { value: "", label: "Sélectionnez..." },
  { value: "A+", label: "A+" },
  { value: "A-", label: "A-" },
  { value: "B+", label: "B+" },
  { value: "B-", label: "B-" },
  { value: "AB+", label: "AB+" },
  { value: "AB-", label: "AB-" },
  { value: "O+", label: "O+" },
  { value: "O-", label: "O-" },
];

export const GENDER_OPTIONS = [
  { value: "", label: "Sélectionnez..." },
  { value: "male", label: "Homme" },
  { value: "female", label: "Femme" },
  { value: "other", label: "Autre" },
];

export const STATUS_OPTIONS = [
  { value: "active", label: "Actif" },
  { value: "inactive", label: "Inactif" },
  { value: "urgent", label: "Urgent" },
  { value: "follow-up", label: "Suivi nécessaire" },
];

// Fonctions utilitaires pour les patients
export const getStatusColor = (status) => {
  switch (status) {
    case STATUS_TYPES.ACTIVE:
      return "bg-gray-800 text-[#3dff0d] border-[#3dff0d]/30";
    case STATUS_TYPES.INACTIVE:
      return "bg-gray-800 text-gray-400 border-gray-400/30";
    case STATUS_TYPES.URGENT:
      return "bg-gray-800 text-red-400 border-red-400/30";
    case STATUS_TYPES.FOLLOW_UP:
      return "bg-gray-800 text-yellow-400 border-yellow-400/30";
    default:
      return "bg-gray-800 text-gray-400 border-gray-400/30";
  }
};

export const getStatusText = (status) => {
  switch (status) {
    case STATUS_TYPES.ACTIVE:
      return "Actif";
    case STATUS_TYPES.INACTIVE:
      return "Inactif";
    case STATUS_TYPES.URGENT:
      return "Urgent";
    case STATUS_TYPES.FOLLOW_UP:
      return "Suivi nécessaire";
    default:
      return status;
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return "Non renseigné";
  return new Date(dateString).toLocaleDateString("fr-FR");
};

export const calculateAge = (dateOfBirth) => {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

export const generatePatientId = (existingPatientsCount) => {
  return `PAT-${new Date().getFullYear()}-${String(existingPatientsCount + 1).padStart(3, "0")}`;
};