import React, { useState, useCallback } from "react";
import { 
  Upload, X, FileText, CheckCircle, Brain, Activity, 
  ChevronDown, Clock, Image as ImageIcon, Check 
} from "lucide-react";

const AnalyzerUpload = ({ onClose, patient }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedScanTypes, setSelectedScanTypes] = useState([]);
  const [selectedAnalysisOptions, setSelectedAnalysisOptions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showScanTypes, setShowScanTypes] = useState(false); 

  const steps = [
    { label: "Téléversement", icon: Upload },
    { label: "Prétraitement", icon: ImageIcon },
    { label: "Analyse IA", icon: Brain },
    { label: "Résultats", icon: CheckCircle }
  ];

  const scanTypes = [
    { id: 't1', label: 'IRM T1', description: 'Anatomie structurale'},
    { id: 't2', label: 'IRM T2', description: 'Contraste fluide'},
    { id: 'flair', label: 'IRM FLAIR', description: 'Suppression du LCR'},
    { id: 'dwi', label: 'IRM DWI', description: 'Diffusion moléculaire'}
  ];

  const analysisProcesses = [
    { id: 'segmentation', label: 'Segmentation tissulaire', description: 'Délimitation des tissus' },
    { id: 'detection', label: 'Détection de lésions', description: 'Identification de pathologies' },
    { id: 'volumetric', label: 'Analyse volumétrique', description: 'Mesures 3D précises' },
    { id: 'ai_assist', label: 'Assistance IA avancée', description: 'Intelligence artificielle' }
  ];

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const validFiles = files.filter(file => 
      file.name.toLowerCase().endsWith('.dcm') || 
      file.name.toLowerCase().endsWith('.dicom') ||
      file.name.toLowerCase().endsWith('.nii') ||
      file.name.toLowerCase().endsWith('.nii.gz') ||
      file.type.includes('dicom') ||
      file.type.includes('image')
    );

    if (validFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...validFiles.map(file => ({
        file,
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2),
        type: getFileType(file.name),
        status: 'uploadé',
        progress: 100
      }))]);
    }
  }, []);

  const handleFileSelect = useCallback((e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => 
      file.name.toLowerCase().endsWith('.dcm') || 
      file.name.toLowerCase().endsWith('.dicom') ||
      file.name.toLowerCase().endsWith('.nii') ||
      file.name.toLowerCase().endsWith('.nii.gz') ||
      file.type.includes('dicom') ||
      file.type.includes('image')
    );

    if (validFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...validFiles.map(file => ({
        file,
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2),
        type: getFileType(file.name),
        status: 'uploadé',
        progress: 100
      }))]);
    }
  }, []);

  const getFileType = (filename) => {
    if (filename.toLowerCase().endsWith('.dcm') || filename.toLowerCase().endsWith('.dicom')) {
      return 'DICOM';
    } else if (filename.toLowerCase().endsWith('.nii') || filename.toLowerCase().endsWith('.nii.gz')) {
      return 'NIfTI';
    } else {
      return 'Image';
    }
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const toggleScanType = (scanTypeId) => {
    setSelectedScanTypes(prev => 
      prev.includes(scanTypeId) 
        ? prev.filter(id => id !== scanTypeId)
        : [...prev, scanTypeId]
    );
  };

  const toggleAnalysisOption = (optionId) => {
    setSelectedAnalysisOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const selectAllScanTypes = () => {
    if (selectedScanTypes.length === scanTypes.length) {
      setSelectedScanTypes([]);
    } else {
      setSelectedScanTypes(scanTypes.map(type => type.id));
    }
  };

  const selectAllAnalysisOptions = () => {
    if (selectedAnalysisOptions.length === analysisProcesses.length) {
      setSelectedAnalysisOptions([]);
    } else {
      setSelectedAnalysisOptions(analysisProcesses.map(process => process.id));
    }
  };

  const handleRunAnalysis = async () => {
    if (uploadedFiles.length === 0 || selectedScanTypes.length === 0) {
      alert("Veuillez téléverser des fichiers et sélectionner au moins un type de scan");
      return;
    }

    setIsAnalyzing(true);
    
    // Simulation du processus d'analyse
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    setIsAnalyzing(false);
  };

  const handleCancel = () => {
    if (window.confirm("Êtes-vous sûr de vouloir annuler ? Tous les fichiers téléversés seront perdus.")) {
      onClose();
    }
  };

  return (
    <>
      
  <div className="fixed inset-0 bg-black/50  backdrop-brightness-50  min-h-screen   flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl max-w-5xl  w-full max-h-[90vh] overflow-y-auto lg:ml-28">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-[#3dff0d] to-green-400 rounded-lg">
                <Brain className="h-6 w-6 text-gray-900" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Analyseur IRM</h2>
                <p className="text-gray-400">
                  {patient ? `Analyse pour ${patient.fullName}` : "Téléversement et analyse des scans IRM"}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>

          {/* Main Content */}
          <div className="p-6 overflow-y-auto flex-grow">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              
              {/* Colonne 1: Upload et fichiers */}
              <div className="xl:col-span-2 space-y-6">
                {/* Zone de Drag & Drop et fichiers */}
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Zone de drag & drop */}
                    <div className="flex-1">
                      <div
                        className={`h-full border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 flex flex-col items-center justify-center ${
                          isDragging 
                            ? 'border-[#3dff0d] bg-[#3dff0d]/10' 
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                      >
                        <Upload className="h-10 w-10 text-gray-400 mb-3" />
                        <h3 className="text-lg font-semibold text-white mb-2">
                          Glissez-déposez vos fichiers
                        </h3>
                        <p className="text-sm text-gray-400 mb-4">
                          ou
                        </p>
                        <input
                          type="file"
                          id="mri-upload"
                          className="hidden"
                          multiple
                          accept=".dcm,.dicom,.nii,.nii.gz,image/dicom"
                          onChange={handleFileSelect}
                        />
                        <label
                          htmlFor="mri-upload"
                          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#3dff0d] text-gray-900 font-bold rounded-lg hover:bg-[#35e600] cursor-pointer transition-colors"
                        >
                          <Upload className="h-4 w-4" />
                          <span>Parcourir</span>
                        </label>
                      </div>
                    </div>

                    {/* Liste des fichiers uploadés */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-white">Fichiers téléversés</h4>
                        {uploadedFiles.length > 0 && (
                          <span className="text-sm text-gray-400">
                            {uploadedFiles.length} fichier(s)
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {uploadedFiles.length > 0 ? (
                          uploadedFiles.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors"
                            >
                              <div className="flex items-center space-x-3 min-w-0 flex-1">
                                <div className="p-2 bg-gray-800 rounded">
                                  <FileText className="h-4 w-4 text-[#3dff0d]" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm text-white truncate">{file.name}</p>
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>{file.type}</span>
                                    <span>{file.size} MB</span>
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => removeFile(index)}
                                className="p-1.5 hover:bg-gray-700 rounded-lg ml-2 flex-shrink-0"
                              >
                                <X className="h-4 w-4 text-gray-400" />
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6 text-gray-500">
                            <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p>Aucun fichier téléversé</p>
                          </div>
                        )}
                      </div>
                      
                      {/* Infos formats */}
                      <div className="mt-4 pt-4 border-t border-gray-700">
                        <p className="text-sm text-gray-400">
                          <span className="text-[#3dff0d]">Formats :</span> 
                          <span className="ml-2 text-gray-300">DICOM, NIfTI, DCM</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Max: 500MB par fichier • Extensions: .dcm, .dicom, .nii, .nii.gz
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Types de scan et Options d'analyse */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Types de scan IRM - Liste déroulante */}
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setShowScanTypes(!showScanTypes)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-800/70 transition-colors border-b border-gray-700"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-700 rounded-lg">
                          <Brain className="h-4 w-4 text-[#3dff0d]" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-lg font-semibold text-white">Types de scan</h4>
                          <p className="text-sm text-gray-400">
                            {selectedScanTypes.length} sélectionné(s)
                          </p>
                        </div>
                      </div>
                    
                    </button>
                    
                  
                      <div className="p-4">
                       
                        <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Processus disponibles</span>
                        <button
                         onClick={selectAllScanTypes}
                          className="text-xs text-[#3dff0d] hover:text-green-400"
                        >
                          {selectedScanTypes.length === scanTypes.length ? 'Tout désélectionner' : 'Tout sélectionner'}
                        </button>
                      </div>
                        <div className="space-y-2">
                          {scanTypes.map((scanType) => (
                            <button
                              key={scanType.id}
                              onClick={() => toggleScanType(scanType.id)}
                              className={`w-full p-3 rounded-lg border text-left transition-all flex items-center space-x-3 ${
                                selectedScanTypes.includes(scanType.id)
                                  ? 'border-[#3dff0d] bg-[#3dff0d]/10'
                                  : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800/30'
                              }`}
                            >
                              <span className="text-lg">{scanType.icon}</span>
                              <div className="flex-1 text-left">
                                <h5 className="font-medium text-white">{scanType.label}</h5>
                                <p className="text-xs text-gray-400">{scanType.description}</p>
                              </div>
                              <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                                selectedScanTypes.includes(scanType.id)
                                  ? 'bg-[#3dff0d] border-[#3dff0d]'
                                  : 'bg-gray-800 border-gray-600'
                              }`}>
                                {selectedScanTypes.includes(scanType.id) && (
                                  <Check className="h-3 w-3 text-gray-900" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    
                  </div>

                  {/* Options d'analyse - Checkboxes */}
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-gray-700">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-700 rounded-lg">
                          <Activity className="h-4 w-4 text-[#3dff0d]" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white">Options d'analyse</h4>
                          <p className="text-sm text-gray-400">
                            {selectedAnalysisOptions.length} sélectionnée(s)
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Processus disponibles</span>
                        <button
                          onClick={selectAllAnalysisOptions}
                          className="text-xs text-[#3dff0d] hover:text-green-400"
                        >
                          {selectedAnalysisOptions.length === analysisProcesses.length ? 'Désélectionner tout' : 'Sélectionner tout'}
                        </button>
                      </div>
                      
                      {analysisProcesses.map((process) => (
                        <label
                          key={process.id}
                          className="flex items-center space-x-3 p-3 rounded-lg border border-gray-700 hover:border-gray-600 hover:bg-gray-800/30 cursor-pointer transition-all"
                        >
                          <div className="relative">
                            <input
                              type="checkbox"
                              checked={selectedAnalysisOptions.includes(process.id)}
                              onChange={() => toggleAnalysisOption(process.id)}
                              className="hidden"
                            />
                            <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                              selectedAnalysisOptions.includes(process.id)
                                ? 'bg-[#3dff0d] border-[#3dff0d]'
                                : 'bg-gray-800 border-gray-600'
                            }`}>
                              {selectedAnalysisOptions.includes(process.id) && (
                                <Check className="h-3 w-3 text-gray-900" />
                              )}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-white">{process.label}</h5>
                            <p className="text-xs text-gray-400">{process.description}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Colonne 2: Processus d'analyse et boutons */}
              <div className="space-y-6">
                {/* Processus d'analyse */}
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gray-700 rounded-lg">
                      <Clock className="h-4 w-4 text-[#3dff0d]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">Processus d'analyse</h4>
                      <p className="text-sm text-gray-400">Étapes de traitement</p>
                    </div>
                  </div>

                  {/* Étapes verticales */}
                  <div className="space-y-4">
                    {steps.map((step, index) => {
                      const StepIcon = step.icon;
                      return (
                        <div key={step.label} className="relative">
                          {/* Ligne de connexion */}
                          {index < steps.length - 1 && (
                            <div className={`absolute left-5 top-10 h-8 w-0.5 ${
                              index < currentStep ? 'bg-[#3dff0d]' : 'bg-gray-700'
                            }`}></div>
                          )}
                          
                          <div className="flex items-start space-x-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              index < currentStep
                                ? 'bg-[#3dff0d] text-gray-900'
                                : index === currentStep
                                ? 'bg-[#3dff0d]/20 text-[#3dff0d] border-2 border-[#3dff0d]'
                                : 'bg-gray-700 text-gray-400'
                            }`}>
                              {index < currentStep ? (
                                <CheckCircle className="h-5 w-5" />
                              ) : (
                                <StepIcon className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 pt-1">
                              <p className={`font-medium ${
                                index <= currentStep ? 'text-white' : 'text-gray-500'
                              }`}>
                                {step.label}
                              </p>
                              {index === currentStep && isAnalyzing && (
                                <div className="flex items-center space-x-2 mt-1">
                                  <Activity className="h-3 w-3 text-[#3dff0d] animate-spin" />
                                  <span className="text-xs text-gray-400">En cours...</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Indicateur de progression */}
                  {isAnalyzing && (
                    <div className="mt-8">
                      <div className="flex justify-between text-sm text-gray-400 mb-1">
                        <span>Progression</span>
                        <span>{Math.round((currentStep / steps.length) * 100)}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#3dff0d] to-green-400 transition-all duration-300"
                          style={{ width: `${(currentStep / steps.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Boutons d'action */}
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="space-y-4">
                    <button
                      onClick={handleRunAnalysis}
                      disabled={isAnalyzing || uploadedFiles.length === 0 || selectedScanTypes.length === 0}
                      className={`w-full py-3.5 px-4 rounded-lg font-bold transition-all flex items-center justify-center space-x-2 ${
                        isAnalyzing || uploadedFiles.length === 0 || selectedScanTypes.length === 0
                          ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-[#3dff0d] to-green-400 text-gray-900 hover:from-[#35e600] hover:to-green-500 shadow-lg shadow-[#3dff0d]/20 hover:shadow-xl hover:shadow-[#3dff0d]/30'
                      }`}
                    >
                      {isAnalyzing ? (
                        <>
                          <Activity className="h-5 w-5 animate-spin" />
                          <span>Analyse en cours...</span>
                        </>
                      ) : (
                        <>
                          <Brain className="h-5 w-5" />
                          <span>Lancer l'analyse</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleCancel}
                      className="w-full py-3 px-4 border border-gray-600 text-gray-400 rounded-lg hover:bg-gray-800 hover:text-gray-300 transition-colors"
                    >
                      Annuler
                    </button>

                    {/* Statistiques rapides */}
                    <div className="pt-4 border-t border-gray-700">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-2 bg-gray-900/50 rounded-lg">
                          <p className="text-sm text-gray-400">Fichiers</p>
                          <p className="text-lg font-semibold text-white">{uploadedFiles.length}</p>
                        </div>
                        <div className="text-center p-2 bg-gray-900/50 rounded-lg">
                          <p className="text-sm text-gray-400">Types sélectionnés</p>
                          <p className="text-lg font-semibold text-white">{selectedScanTypes.length}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer avec boutons additionnels */}
          <div className="p-4 border-t border-gray-800 bg-gray-900/80 flex-shrink-0">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${isAnalyzing ? 'animate-pulse bg-[#3dff0d]' : 'bg-gray-600'}`}></div>
                <p className="text-sm text-gray-400">
                  {isAnalyzing ? 
                    `Étape ${currentStep + 1} sur ${steps.length} - ${steps[currentStep].label}` : 
                    uploadedFiles.length > 0 ? 
                    `${uploadedFiles.length} fichier(s) prêt(s) pour analyse` : 
                    'Prêt pour le téléversement'
                  }
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-xs text-gray-500">
                  MRIAnalyzer v2.0 • IA Médicale
                </div>
                {/* Boutons additionnels en bas */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => setUploadedFiles([])}
                    disabled={uploadedFiles.length === 0}
                    className="px-3 py-1.5 text-xs border border-gray-700 text-gray-400 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Effacer fichiers
                  </button>
                  <button
                    onClick={() => {
                      setSelectedScanTypes([]);
                      setSelectedAnalysisOptions([]);
                    }}
                    disabled={selectedScanTypes.length === 0 && selectedAnalysisOptions.length === 0}
                    className="px-3 py-1.5 text-xs border border-gray-700 text-gray-400 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Effacer sélections
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyzerUpload;