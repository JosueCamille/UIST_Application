import { useState, FormEvent } from 'react';
import { Campus, AcademicDirector, Maquette, Teacher, Student, Filiere, AcademicYear } from '../types';
import { Building2, UserCheck, Users, GraduationCap, Clock, CheckCircle2, AlertCircle, Plus, Sparkles } from 'lucide-react';

interface RoleDGProps {
  campuses: Campus[];
  directors: AcademicDirector[];
  maquettes: Maquette[];
  teachers: Teacher[];
  students: Student[];
  presenceLogs: any[];
  courses: any[];
  classes: any[];
  filieres: Filiere[];
  years: AcademicYear[];
  createCampus: (name: string, location: string, directorId?: string) => { success: boolean; message?: string };
  createDirector: (name: string, email: string, phone: string, campusId?: string) => { success: boolean };
  assignDirectorToCampus: (directorId: string, campusId: string) => void;
  validateMaquette: (maquetteId: string) => void;
  createAcademicYear: (name: string, makeActive?: boolean) => { success: boolean; message?: string };
  setActiveAcademicYear: (yearId: string) => void;
}

export default function RoleDG({
  campuses,
  directors,
  maquettes,
  teachers,
  students,
  presenceLogs,
  courses,
  classes,
  filieres,
  years,
  createCampus,
  createDirector,
  assignDirectorToCampus,
  validateMaquette,
  createAcademicYear,
  setActiveAcademicYear
}: RoleDGProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'campuses' | 'directors' | 'maquettes' | 'teachers' | 'years'>('dashboard');

  // DG Forms state
  const [campusName, setCampusName] = useState('');
  const [campusLocation, setCampusLocation] = useState('');
  const [selectedDirectorForCampus, setSelectedDirectorForCampus] = useState('');

  const [dirName, setDirName] = useState('');
  const [dirEmail, setDirEmail] = useState('');
  const [dirPhone, setDirPhone] = useState('');
  const [selectedCampusForDir, setSelectedCampusForDir] = useState('');
  const [academicYearName, setAcademicYearName] = useState('');

  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Computations
  const totalStudents = students.length;
  const fullyPaidStudentsCount = students.filter(s => s.isFullyPaid).length;
  const staffCount = teachers.length + directors.length + 4; // simulated administrative staff count
  const teachersCount = teachers.length;

  // Track hours
  const totalHoursTaught = presenceLogs
    .filter(l => l.verifiedByScolarite)
    .reduce((acc, l) => acc + l.hours, 0);

  const handleCreateCampusSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!campusName || !campusLocation) {
      setFormMsg({ type: 'error', text: 'Veuillez remplir tous les champs.' });
      return;
    }
    const res = createCampus(campusName, campusLocation, selectedDirectorForCampus || undefined);
    if (res.success) {
      setFormMsg({ type: 'success', text: `Campus "${campusName}" de l'Université créé avec succès !` });
      setCampusName('');
      setCampusLocation('');
      setSelectedDirectorForCampus('');
    } else {
      setFormMsg({ type: 'error', text: res.message || 'Une erreur est survenue.' });
    }
  };

  const handleCreateDirectorSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!dirName || !dirEmail || !dirPhone) {
      setFormMsg({ type: 'error', text: 'Veuillez remplir tous les champs requis.' });
      return;
    }
    const res = createDirector(dirName, dirEmail, dirPhone, selectedCampusForDir || undefined);
    if (res.success) {
      setFormMsg({ type: 'success', text: `Directeur Académique "${dirName}" créé et rattaché avec succès !` });
      setDirName('');
      setDirEmail('');
      setDirPhone('');
      setSelectedCampusForDir('');
    } else {
      setFormMsg({ type: 'error', text: 'Échec de la création.' });
    }
  };

  const handleCreateAcademicYearSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!academicYearName) return;

    const res = createAcademicYear(academicYearName, true);
    if (res.success) {
      setFormMsg({ type: 'success', text: `Année académique "${academicYearName}" créée et activée.` });
      setAcademicYearName('');
    } else {
      setFormMsg({ type: 'error', text: res.message || 'Création impossible.' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Visual Header card */}
      <div className="bg-gradient-to-r from-univ-blue to-blue-900 border border-slate-200 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-univ-yellow/20 text-univ-yellow text-xs font-bold font-mono tracking-widest px-2.5 py-1 rounded-full uppercase border border-univ-yellow/30">
            Cabinet du Directeur Général
          </span>
          <h1 className="text-3xl font-display font-bold tracking-tight mt-2">Bienvenue, Mme la Directrice Générale</h1>
          <p className="text-blue-100 text-sm mt-1">Supervision globale, décisions académiques, pilotage du budget et extension des infrastructures.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'dashboard' ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Vue d'Ensemble
          </button>
          <button
            onClick={() => setActiveTab('campuses')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'campuses' ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Infrastructures & Campus
          </button>
          <button
            onClick={() => setActiveTab('maquettes')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'maquettes' ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Maquettes ({maquettes.filter(m => m.status === 'draft').length} en attente)
          </button>
          <button
            onClick={() => setActiveTab('years')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'years' ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Années Académiques
          </button>
        </div>
      </div>

      {/* Main Tabs */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200/80 rounded-xl p-5 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-slate-500 text-xs font-medium uppercase font-mono">Étudiants Inscrits</span>
                  <h3 className="text-3xl font-display font-bold text-univ-dark mt-1">{totalStudents}</h3>
                </div>
                <div className="bg-blue-50 p-2.5 rounded-lg text-univ-blue">
                  <GraduationCap size={20} />
                </div>
              </div>
              <div className="mt-3 flex items-center text-xs text-slate-500 gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Inscriptions actives sur l'année</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-5 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-slate-500 text-xs font-medium uppercase font-mono">Étudiants à Jour</span>
                  <h3 className="text-3xl font-display font-bold text-emerald-600 mt-1">{fullyPaidStudentsCount}</h3>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-lg text-emerald-600">
                  <UserCheck size={20} />
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                Soit <strong className="text-slate-700">{Math.round((fullyPaidStudentsCount / (totalStudents || 1)) * 100)}%</strong> des effectifs réglés
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-5 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-slate-500 text-xs font-medium uppercase font-mono">Masse Salariale / Employés</span>
                  <h3 className="text-3xl font-display font-bold text-univ-dark mt-1">{staffCount}</h3>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg text-slate-600">
                  <Users size={20} />
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                Comprend profs, directeurs et admin
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-5 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-slate-500 text-xs font-medium uppercase font-mono">Volume Horaire Réalisé</span>
                  <h3 className="text-3xl font-display font-bold text-univ-blue mt-1">{totalHoursTaught} hrs</h3>
                </div>
                <div className="bg-amber-50 p-2.5 rounded-lg text-amber-600">
                  <Clock size={20} />
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                Cours validés par les scolarités
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Campus and Filières Overview */}
            <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-display font-semibold text-univ-dark">Cartographie Académique</h3>
                <span className="text-xs font-mono text-slate-500">Campus & Filières</span>
              </div>
              <div className="p-5 space-y-6">
                <p className="text-slate-500 text-sm">Aperçu rapide des implantations de l'université et des filières enseignées.</p>
                
                {/* Campuses Overview */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700 text-sm border-b pb-2">Nos Campus</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {campuses.map(campus => (
                      <div key={campus.id} className="p-4 border border-blue-100 bg-blue-50/30 rounded-lg flex items-start gap-3">
                        <Building2 size={24} className="text-univ-blue mt-0.5" />
                        <div>
                          <h5 className="font-bold text-slate-800">{campus.name}</h5>
                          <p className="text-xs text-slate-500 mt-0.5">{campus.location}</p>
                          <p className="text-[10px] uppercase font-bold text-univ-blue mt-2">
                            {directors.find(d => d.id === campus.directorId)?.name || 'Directeur non assigné'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Filières Overview */}
                <div className="space-y-3 pt-4">
                  <h4 className="font-semibold text-slate-700 text-sm border-b pb-2">Filières Agréées</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filieres.map(filiere => (
                      <div key={filiere.id} className="p-3 border border-slate-100 bg-white rounded-lg hover:border-blue-100 transition-colors shadow-none hover:shadow-xs">
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="font-bold text-slate-800 text-sm">{filiere.name}</h5>
                          <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                            {filiere.id.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2">{filiere.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* General Lists (Directors) */}
            <div className="bg-white border border-slate-200/80 rounded-xl shadow-sm p-5 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-semibold text-univ-dark">Directeurs de Campus</h3>
                <Building2 size={18} className="text-slate-400" />
              </div>
              <p className="text-xs text-slate-500">Rapports académiques sous la responsabilité de la direction générale.</p>
              <div className="space-y-3">
                {directors.map(dir => {
                  const linkedCampus = campuses.find(c => c.id === dir.campusId);
                  return (
                    <div key={dir.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-all flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-slate-800 text-sm">{dir.name}</h4>
                        <p className="text-xs text-slate-500">{dir.email}</p>
                        <p className="text-xs text-univ-blue font-medium mt-1">
                          {linkedCampus ? `🏢 ${linkedCampus.name}` : '⚠️ Aucun campus rattaché'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => setActiveTab('directors')}
                className="w-full mt-2 py-2 text-xs font-semibold text-univ-blue bg-blue-50 hover:bg-univ-blue hover:text-white rounded-lg transition-all border border-blue-100"
              >
                + Ajouter ou Rattacher un Directeur
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Campus infrastructure section */}
      {activeTab === 'campuses' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main List */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Infrastructures Universitaires en Activité</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campuses.map(campus => {
                const linkedDirector = directors.find(d => d.id === campus.directorId);
                const campusStudents = students.filter(s => {
                  const cls = classes.find(cl => cl.id === s.classLevelId);
                  // For mock purpose, distribute evenly or check if campus link exists
                  return true;
                });
                return (
                  <div key={campus.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 relative hover:shadow-md transition-all">
                    <span className="absolute top-4 right-4 bg-univ-blue/10 text-univ-blue px-2 py-0.5 rounded text-xs font-mono font-bold">
                      {campus.id.toUpperCase()}
                    </span>
                    <h4 className="font-display font-semibold text-base text-univ-dark pr-12">{campus.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">📍 {campus.location}</p>
                    <div className="mt-4 pt-3 border-t border-slate-200/50 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Directeur Académique :</span>
                        <span className="font-medium text-slate-700">{linkedDirector ? linkedDirector.name : 'Non attribué'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Contact Direction :</span>
                        <span className="text-slate-600 font-mono">{linkedDirector ? linkedDirector.phone : '-'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Creation card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-blue">
              <Building2 size={20} />
              <h3 className="font-display font-bold text-slate-800">Nouveau Campus</h3>
            </div>
            <p className="text-xs text-slate-500">Outil réservé au DG pour l'extension et l'ouverture de nouveaux complexes.</p>

            {formMsg && (
              <div className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                formMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500' : 'bg-red-50 text-red-800 border-l-4 border-univ-red'
              }`}>
                {formMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{formMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleCreateCampusSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nom du Campus *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Campus Université Abidjan Cocody"
                  value={campusName}
                  onChange={e => setCampusName(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-univ-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Adresse / Localisation *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Rue 10 x Avenue Blaise Diagne"
                  value={campusLocation}
                  onChange={e => setCampusLocation(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-univ-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Attribuer un Directeur Académique</label>
                <select
                  value={selectedDirectorForCampus}
                  onChange={e => setSelectedDirectorForCampus(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-univ-blue"
                >
                  <option value="">-- Sélectionner ou laisser vide --</option>
                  {directors.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} {d.campusId ? '(Déjà Assigné ailleurs)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-bold text-white bg-univ-blue hover:bg-slate-800 rounded-lg transition-all"
              >
                Créer l'Infrastructure
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Directors Tab */}
      {activeTab === 'directors' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Registre des Directeurs Académiques</h3>
            <p className="text-xs text-slate-500">Chaque campus est administré par un Directeur Académique nommé par le DG. Le directeur gère en autonomie les maquettes et l'attribution des cours.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-210 text-slate-500 font-semibold uppercase tracking-wider">
                    <th className="py-2.5">Directeur</th>
                    <th className="py-2.5">Email</th>
                    <th className="py-2.5">Téléphone</th>
                    <th className="py-2.5">Campus rattaché</th>
                    <th className="py-2.5 text-right">Rattachement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {directors.map(dir => {
                    const matchedCampus = campuses.find(c => c.id === dir.campusId);
                    return (
                      <tr key={dir.id} className="hover:bg-slate-50">
                        <td className="py-3 font-semibold text-slate-800">{dir.name}</td>
                        <td className="py-3 text-slate-600 font-mono text-xs">{dir.email}</td>
                        <td className="py-3 text-slate-500 font-mono text-xs">{dir.phone}</td>
                        <td className="py-3">
                          {matchedCampus ? (
                            <span className="bg-blue-100 text-univ-blue text-xs font-medium px-2 py-1 rounded">
                              {matchedCampus.name}
                            </span>
                          ) : (
                            <span className="text-amber-600 text-xs font-semibold block italic">⚠️ Aucun</span>
                          )}
                        </td>
                        <td className="py-3 text-right">
                          <select
                            onChange={e => {
                              if (e.target.value) {
                                assignDirectorToCampus(dir.id, e.target.value);
                              }
                            }}
                            defaultValue={dir.campusId || ""}
                            className="text-xs border border-slate-200 rounded-lg p-1.5 bg-white"
                          >
                            <option value="">Rattacher à...</option>
                            {campuses.map(c => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-blue">
              <UserCheck size={20} />
              <h3 className="font-display font-bold text-slate-800">Nouveau Directeur Académique</h3>
            </div>
            <p className="text-xs text-slate-500">Un compte utilisateur rattaché sera généré en parallèle.</p>

            {formMsg && (
              <div className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                formMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
              }`}>
                <span>{formMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleCreateDirectorSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nom Complet *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Prof. Ousmane Kane"
                  value={dirName}
                  onChange={e => setDirName(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-univ-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Professionnel *</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: o.kane@uist.ci"
                  value={dirEmail}
                  onChange={e => setDirEmail(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-univ-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Téléphone Secrétariat *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: +225 07 60 00 00 00"
                  value={dirPhone}
                  onChange={e => setDirPhone(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-univ-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Affecter immédiatement au Campus</label>
                <select
                  value={selectedCampusForDir}
                  onChange={e => setSelectedCampusForDir(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-univ-blue"
                >
                  <option value="">-- Laisser sans affectation --</option>
                  {campuses.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-bold text-white bg-univ-blue hover:bg-slate-800 rounded-lg transition-all"
              >
                Créer l'Académicien
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Maquettes validation Workflow */}
      {activeTab === 'maquettes' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Validation des Maquettes Pédagogiques</h3>
              <p className="text-xs text-slate-500">Conformément aux directives, le Directeur Général doit valider les maquettes rédigées par les Directeurs Académiques avant mise en application.</p>
            </div>
            <span className="bg-blue-50 text-univ-blue font-mono font-bold text-xs p-2 rounded-lg border border-blue-105">
              Service de Validation
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {maquettes.length === 0 ? (
              <div className="text-center p-8 bg-slate-50 rounded-xl text-slate-400 text-sm">
                Aucune maquette ou programme n'a encore été créé.
              </div>
            ) : (
              maquettes.map(maq => {
                const classLevel = classes.find(cl => cl.id === maq.classLevelId);
                const classFiliere = filieres.find(f => f.id === classLevel?.filiereId);
                const directorName = directors.find(d => d.id === maq.redigeParId)?.name || 'Directeur Académique';
                
                return (
                  <div key={maq.id} className="border border-slate-100 rounded-xl p-5 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold ${
                          maq.status === 'validated' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {maq.status === 'validated' ? '✓ Validée' : '⚠️ En attente de validation'}
                        </span>
                        <span className="text-xs font-mono text-slate-500 font-bold">Rédigée par : {directorName}</span>
                      </div>
                      <h4 className="font-display font-bold text-base text-univ-dark">
                        {classLevel?.name} ({classFiliere?.name})
                      </h4>
                      <div className="text-xs text-slate-500 space-y-1">
                        <p className="font-semibold text-slate-700">Matières & Coeffs inclus :</p>
                        <ul className="list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
                          {maq.courses.map((mqc, idx) => {
                            const courseName = courses.find(c => c.id === mqc.courseId)?.name || mqc.courseId;
                            return (
                              <li key={idx} className="font-mono text-slate-600">
                                {courseName} (Coef: {mqc.coef})
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-end gap-2 justify-start">
                      {maq.status === 'draft' ? (
                        <button
                          onClick={() => validateMaquette(maq.id)}
                          className="px-4 py-2 bg-univ-blue hover:bg-emerald-600 hover:text-white text-white rounded-lg text-xs font-bold transition-all shadow-sm"
                        >
                          Valider le Programme
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-semibold">
                          <CheckCircle2 size={16} />
                          <span>Programme Officiel Actif</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {activeTab === 'years' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Gestion des Années Académiques</h3>
            <p className="text-xs text-slate-500">Activez l'année en cours pour les inscriptions, paiements, maquettes et rapports annuels.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {years.map(year => (
                <div key={year.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-800">{year.name}</h4>
                    <span className={`inline-flex mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      year.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {year.status === 'active' ? 'Active' : 'Archivée'}
                    </span>
                  </div>
                  <button
                    disabled={year.status === 'active'}
                    onClick={() => setActiveAcademicYear(year.id)}
                    className="px-3 py-1.5 bg-univ-blue text-white disabled:bg-slate-200 disabled:text-slate-400 text-xs font-bold rounded-lg hover:bg-slate-800 transition"
                  >
                    Activer
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-blue">
              <Plus size={18} />
              <h3 className="font-display font-bold text-slate-800">Nouvelle Année</h3>
            </div>
            <form onSubmit={handleCreateAcademicYearSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Libellé *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: 2026-2027"
                  value={academicYearName}
                  onChange={e => setAcademicYearName(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5"
                />
              </div>
              <button type="submit" className="w-full py-2.5 px-4 text-xs font-bold text-white bg-univ-blue hover:bg-slate-800 rounded-lg transition-all">
                Créer et activer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
