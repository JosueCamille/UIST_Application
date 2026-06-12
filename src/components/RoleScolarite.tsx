import { useState, FormEvent } from 'react';
import { Student, Course, ClassLevel, Filiere, Teacher, PresenceLog, Grade, Payment } from '../types';
import { UserPlus, CheckSquare, Award, BookOpen, Send, CheckCircle2, ChevronRight, X, Sparkles, FolderPlus } from 'lucide-react';
import { printElementById } from '../utils/printDocument';
import { exportRowsToCsv, exportRowsToExcel, printHtmlDocument } from '../utils/exportDocument';

interface RoleScolariteProps {
  students: Student[];
  teachers: Teacher[];
  courses: Course[];
  classes: ClassLevel[];
  filieres: Filiere[];
  presenceLogs: PresenceLog[];
  grades: Grade[];
  saveStudent: (studentData: any) => any;
  verifyPresenceLogByScolarite: (logId: string, verified: boolean) => void;
  createClassLevel: (name: string, filiereId: string, tuitionFee: number) => void;
  createFiliere: (name: string, description: string) => void;
  notifyParentsForPublishedGrades: (classLevelId: string) => { success: boolean; count: number };
}

export default function RoleScolarite({
  students,
  teachers,
  courses,
  classes,
  filieres,
  presenceLogs,
  grades,
  saveStudent,
  verifyPresenceLogByScolarite,
  createClassLevel,
  createFiliere,
  notifyParentsForPublishedGrades
}: RoleScolariteProps) {
  const [activeTab, setActiveTab] = useState<'students' | 'presence' | 'classes' | 'pv_management'>('students');

  // Student form state
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [studentFormName, setStudentFormName] = useState('');
  const [studentFormEmail, setStudentFormEmail] = useState('');
  const [studentFormPhone, setStudentFormPhone] = useState('');
  const [studentFormParentName, setStudentFormParentName] = useState('');
  const [studentFormParentEmail, setStudentFormParentEmail] = useState('');
  const [studentFormParentPhone, setStudentFormParentPhone] = useState('');
  const [studentFormClassLevelId, setStudentFormClassLevelId] = useState('');
  const [studentFormFiliereId, setStudentFormFiliereId] = useState('');

  // Class / Filiere creation state
  const [newClassName, setNewClassName] = useState('');
  const [newClassFiliereId, setNewClassFiliereId] = useState('');
  const [newClassTuition, setNewClassTuition] = useState('1200000');

  const [newFiliereName, setNewFiliereName] = useState('');
  const [newFiliereDesc, setNewFiliereDesc] = useState('');

  // Selected class for PV simulation
  const [pvSelectedClassId, setPvSelectedClassId] = useState('cl1');
  const [isPvPublished, setIsPvPublished] = useState(false);

  const [formMsg, setFormMsg] = useState<string | null>(null);

  // Submit Student
  const handleStudentFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentFormName || !studentFormEmail || !studentFormClassLevelId || !studentFormFiliereId) {
      alert('Veuillez remplir les informations de base.');
      return;
    }

    const selectedClass = classes.find(c => c.id === studentFormClassLevelId);
    const amountPaid = editingStudent ? editingStudent.amountPaid : 0;
    const initialTuition = selectedClass ? selectedClass.tuitionFee : 1200000;

    const saved = saveStudent({
      id: editingStudent?.id,
      name: studentFormName,
      email: studentFormEmail,
      phone: studentFormPhone || '+225 07 00 00 00 00',
      parentName: studentFormParentName || 'Tuteur sans nom',
      parentEmail: studentFormParentEmail || 'tuteur@gmail.com',
      parentPhone: studentFormParentPhone || '+225 05 00 00 00 00',
      parentNotify: true,
      filiereId: studentFormFiliereId,
      classLevelId: studentFormClassLevelId,
      academicYearId: 'y2', // active
      registrationDate: editingStudent?.registrationDate || new Date().toISOString().split('T')[0],
      tuitionFee: initialTuition,
      amountPaid
    });

    setFormMsg(editingStudent ? "Étudiant mis à jour avec succès !" : "Étudiant inscrit avec matricule généré !");
    setEditingStudent(null);
    clearStudentForm();
    setTimeout(() => setFormMsg(null), 3000);
  };

  const clearStudentForm = () => {
    setStudentFormName('');
    setStudentFormEmail('');
    setStudentFormPhone('');
    setStudentFormParentName('');
    setStudentFormParentEmail('');
    setStudentFormParentPhone('');
    setStudentFormClassLevelId('');
    setStudentFormFiliereId('');
  };

  const startEdit = (st: Student) => {
    setEditingStudent(st);
    setStudentFormName(st.name);
    setStudentFormEmail(st.email);
    setStudentFormPhone(st.phone);
    setStudentFormParentName(st.parentName);
    setStudentFormParentEmail(st.parentEmail);
    setStudentFormParentPhone(st.parentPhone);
    setStudentFormClassLevelId(st.classLevelId);
    setStudentFormFiliereId(st.filiereId);
  };

  // Class addition
  const handleAddNewClassSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newClassName || !newClassFiliereId) return;
    createClassLevel(newClassName, newClassFiliereId, Number(newClassTuition));
    setNewClassName('');
    alert(`Classe de Formation "${newClassName}" ajoutée !`);
  };

  // Filiere addition
  const handleAddNewFiliereSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newFiliereName) return;
    createFiliere(newFiliereName, newFiliereDesc);
    setNewFiliereName('');
    setNewFiliereDesc('');
    alert(`Filière Universitaire "${newFiliereName}" enregistrée !`);
  };

  // Bridge Report to Compta
  const handleTransferHoursReportToCompta = () => {
    const verifiedUnpaid = presenceLogs.filter(l => l.verifiedByScolarite && l.paidStatus === 'unpaid');
    if (verifiedUnpaid.length === 0) {
      alert('Aucune nouvelle heure de présence enseignant en attente de paiement.');
      return;
    }
    alert(`Rapport scellé! ${verifiedUnpaid.reduce((acc, l) => acc + l.hours, 0)} heures de cours validées transmises à la comptabilité pour génération de fiches de paie.`);
  };

  // PV Calculations
  const getStudentCourseAverage = (studId: string, courseId: string) => {
    const sGrade = grades.find(g => g.studentId === studId && g.courseId === courseId);
    if (!sGrade) return 0;
    const classAvg = sGrade.classGrades.length > 0 
      ? sGrade.classGrades.reduce((a, b) => a + b, 0) / sGrade.classGrades.length
      : 10;
    const examGrade = sGrade.examGrade !== null ? sGrade.examGrade : 10;
    let baseModuleAvg = classAvg * 0.4 + examGrade * 0.6;
    if (baseModuleAvg < 10 && sGrade.secondSessionGrade !== null) {
      baseModuleAvg = Math.max(baseModuleAvg, sGrade.secondSessionGrade);
    }
    return baseModuleAvg;
  };

  const getStudentTotalGPA = (studId: string, classCourses: Course[]) => {
    if (classCourses.length === 0) return 0;
    let weightedSum = 0;
    let coeffSum = 0;
    classCourses.forEach(c => {
      weightedSum += getStudentCourseAverage(studId, c.id) * c.coef;
      coeffSum += c.coef;
    });
    return coeffSum > 0 ? Number((weightedSum / coeffSum).toFixed(2)) : 0;
  };

  const getSortedPVList = (classLevelId: string) => {
    const classStudents = students.filter(s => s.classLevelId === classLevelId);
    const classCourses = courses.filter(c => c.classLevelId === classLevelId);
    
    const computed = classStudents.map(s => {
      const gpa = getStudentTotalGPA(s.id, classCourses);
      return { student: s, gpa };
    });

    // Sort by gpa descending to get ranks
    computed.sort((a, b) => b.gpa - a.gpa);
    return computed.map((item, idx) => ({
      ...item,
      rank: idx + 1
    }));
  };

  const getStudentExportRows = () => students.map(st => {
    const matchedClass = classes.find(cl => cl.id === st.classLevelId);
    const matchedFiliere = filieres.find(f => f.id === st.filiereId);
    return {
      Matricule: st.matricule,
      Nom: st.name,
      Email: st.email,
      Telephone: st.phone,
      Filiere: matchedFiliere?.name || '',
      Classe: matchedClass?.name || '',
      Parent: st.parentName,
      EmailParent: st.parentEmail,
      Frais: st.tuitionFee,
      Paye: st.amountPaid,
      Reste: Math.max(0, st.tuitionFee - st.amountPaid)
    };
  });

  const printStudentList = () => {
    const rows = getStudentExportRows();
    printHtmlDocument('Liste des etudiants', `
      <div class="header">
        <img class="logo" src="/logo/logo-UIST.png" alt="Logo UIST" />
        <div>
          <h2>Liste de classe des etudiants</h2>
          <p class="muted">Edition scolarite - ${new Date().toLocaleDateString()}</p>
        </div>
      </div>
      <table>
        <thead>
          <tr><th>Matricule</th><th>Nom</th><th>Classe</th><th>Parent</th><th>Telephone</th><th>Reste a payer</th></tr>
        </thead>
        <tbody>
          ${rows.map(row => `<tr><td>${row.Matricule}</td><td>${row.Nom}</td><td>${row.Classe}</td><td>${row.Parent}</td><td>${row.Telephone}</td><td>${row.Reste.toLocaleString()} FCFA</td></tr>`).join('')}
        </tbody>
      </table>
    `);
  };

  return (
    <div className="space-y-6">
      {/* Scolarite Top Card */}
      <div className="bg-gradient-to-r from-univ-blue to-cyan-900 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-blue-900">
        <div>
          <span className="bg-cyan-400 text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Service Scolarité & Concours
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Gestion Pédagogique Universitaire</h1>
          <p className="text-cyan-100 text-xs mt-1">Inscriptions administratives, feuilles de présences, procès-verbaux de délibérations académiques.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['students', 'presence', 'classes', 'pv_management'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {tab === 'students' && 'Gestion Étudiants'}
              {tab === 'presence' && 'Feuilles Émargements'}
              {tab === 'classes' && 'Filières & Niveaux'}
              {tab === 'pv_management' && 'Procès-Verbaux'}
            </button>
          ))}
        </div>
      </div>

      {formMsg && (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-sm flex items-center gap-2">
          <CheckCircle2 size={18} className="text-emerald-500" />
          <span>{formMsg}</span>
        </div>
      )}

      {/* 1. STUDS REGISTRATION */}
      {activeTab === 'students' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Registre des Étudiants Inscrits (UIST & 2ITS)</h3>
            <p className="text-xs text-slate-500">Mise à jour des coordonnées des étudiants du pôle universitaire ainsi que leurs cautions d'études.</p>
            
            <div className="flex flex-wrap gap-2">
              <button onClick={() => exportRowsToCsv('liste-etudiants-uist', getStudentExportRows())} className="px-3 py-1.5 bg-slate-100 hover:bg-univ-blue hover:text-white text-xs font-bold rounded-lg transition">CSV</button>
              <button onClick={() => exportRowsToExcel('liste-etudiants-uist', getStudentExportRows())} className="px-3 py-1.5 bg-slate-100 hover:bg-univ-blue hover:text-white text-xs font-bold rounded-lg transition">XLS</button>
              <button onClick={printStudentList} className="px-3 py-1.5 bg-univ-blue text-white hover:bg-slate-800 text-xs font-bold rounded-lg transition">PDF</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase pb-2">
                    <th className="py-2.5">Matricule</th>
                    <th className="py-2.5">Nom d'Étudiant</th>
                    <th className="py-2.5">Cursus d'Admission</th>
                    <th className="py-2.5">Scolarité</th>
                    <th className="py-2.5 text-right">Édition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map(st => {
                    const matchedClass = classes.find(cl => cl.id === st.classLevelId);
                    return (
                      <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-2.5 font-mono font-bold text-slate-700">{st.matricule}</td>
                        <td className="py-2.5">
                          <p className="font-bold text-slate-800">{st.name}</p>
                          <span className="text-[10px] text-slate-500">{st.email} • {st.phone}</span>
                        </td>
                        <td className="py-2.5 font-medium text-slate-650">
                          {matchedClass ? matchedClass.name : 'N/A'}
                        </td>
                        <td className="py-2.5 font-mono text-[11px]">
                          <strong>{st.amountPaid.toLocaleString()} / {st.tuitionFee.toLocaleString()} F</strong>
                          <span className={`block font-bold text-[10px] ${st.isFullyPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {st.isFullyPaid ? 'Compte soldé' : 'Solde restant: ' + (st.tuitionFee - st.amountPaid).toLocaleString() + ' F'}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <button
                            onClick={() => startEdit(st)}
                            className="px-2.5 py-1 text-xs text-univ-blue bg-blue-50 hover:bg-univ-blue hover:text-white rounded transition font-bold"
                          >
                            Modifier
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-slate-800">
              {editingStudent ? "Modifier l'Étudiant" : "Formulaire d'Inscription"}
            </h3>
            <p className="text-xs text-slate-500">Renseignez correctement l'ensemble des coordonnées scolaires et familiales.</p>

            <form onSubmit={handleStudentFormSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Nom Complet *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Babacar Seck"
                  value={studentFormName}
                  onChange={e => setStudentFormName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Étudiant *</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: b.seck@uist.ci"
                  value={studentFormEmail}
                  onChange={e => setStudentFormEmail(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Téléphone Portable</label>
                <input
                  type="text"
                  placeholder="Ex: +225 07 10 02 03 00"
                  value={studentFormPhone}
                  onChange={e => setStudentFormPhone(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5"
                />
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-[10px] font-bold text-univ-blue uppercase tracking-widest block mb-2">Pôle Pédagogique</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Filière</label>
                    <select
                      required
                      value={studentFormFiliereId}
                      onChange={e => setStudentFormFiliereId(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-2 bg-white"
                    >
                      <option value="">Sélectionner</option>
                      {filieres.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Niveau / Section</label>
                    <select
                      required
                      value={studentFormClassLevelId}
                      onChange={e => setStudentFormClassLevelId(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-2 bg-white"
                    >
                      <option value="">Sélectionner</option>
                      {classes
                        .filter(f => !studentFormFiliereId || f.filiereId === studentFormFiliereId)
                        .map(cl => (
                          <option key={cl.id} value={cl.id}>{cl.name}</option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-3">
                <span className="text-[10px] font-bold text-univ-red uppercase tracking-widest block">Tuteur / Parent d'Élève</span>
                
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Nom complet du Parent</label>
                  <input
                    type="text"
                    placeholder="Ex: M. Amadou Seck"
                    value={studentFormParentName}
                    onChange={e => setStudentFormParentName(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-lg p-2"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Email Parent</label>
                    <input
                      type="email"
                      placeholder="parent@gmail.com"
                      value={studentFormParentEmail}
                      onChange={e => setStudentFormParentEmail(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded-lg p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">Téléphone Parent</label>
                    <input
                      type="text"
                      placeholder="+225 05 12 34 56 78"
                      value={studentFormParentPhone}
                      onChange={e => setStudentFormParentPhone(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded-lg p-2"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="grow py-2 px-4 bg-univ-blue hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition"
                >
                  {editingStudent ? "Enregistrer" : "Effectuer l'Inscription"}
                </button>
                {editingStudent && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingStudent(null);
                      clearStudentForm();
                    }}
                    className="px-3 bg-slate-100 rounded-lg hover:bg-slate-200 text-slate-400"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. EMARGEMENTS & HOURS */}
      {activeTab === 'presence' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Validation des Émargements (Suivi Heures)</h3>
              <p className="text-xs text-slate-500">Pour chaque cours effectué, vérifiez et validez la déclaration horaire de l'enseignant pour transmission automatique à la comptabilité de l'université.</p>
            </div>
            
            <button
              onClick={handleTransferHoursReportToCompta}
              className="px-4 py-2 bg-univ-blue font-bold text-white text-xs hover:bg-slate-800 transition rounded-lg flex items-center gap-1.5 shadow"
            >
              <Send size={14} />
              <span>Transmettre Rapport à la Comptabilité</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-100/70 border-b border-slate-220 text-slate-550 font-bold uppercase tracking-wider">
                  <th className="py-2.5 pl-2">Date</th>
                  <th className="py-2.5">Classe & Matière</th>
                  <th className="py-2.5">Enseignant</th>
                  <th className="py-2.5 text-center">Heures déclarées</th>
                  <th className="py-2.5">Taux Salarié</th>
                  <th className="py-2.5">Statut de validation</th>
                  <th className="py-2.5 text-right pr-2">Action Scolarité</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {presenceLogs.map(log => {
                  const teacher = teachers.find(t => t.id === log.teacherId);
                  const course = courses.find(c => c.id === log.courseId);
                  const cl = classes.find(c => c.id === course?.classLevelId);
                  return (
                    <tr key={log.id} className="hover:bg-slate-50 font-medium">
                      <td className="py-3 pl-2 font-mono text-slate-500">{log.date}</td>
                      <td className="py-3">
                        <span className="block text-slate-800 font-bold">{course?.name}</span>
                        <span className="text-[10px] text-slate-500 uppercase">{cl?.name}</span>
                      </td>
                      <td className="py-3 text-slate-700 font-semibold">{teacher?.name}</td>
                      <td className="py-3 text-center text-slate-800 font-bold font-mono">{log.hours} hrs</td>
                      <td className="py-3 font-mono text-slate-550 text-xs">{(teacher?.hourlyRate || 10000).toLocaleString()} F / h</td>
                      <td className="py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          log.verifiedByScolarite ? 'bg-emerald-50 text-emerald-800 border-l-2 border-emerald-500' : 'bg-amber-50 text-amber-800 border-l-2 border-amber-500'
                        }`}>
                          {log.verifiedByScolarite ? 'Validé par scolarité' : 'En attente de contrôle'}
                        </span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        {!log.verifiedByScolarite ? (
                          <button
                            onClick={() => verifyPresenceLogByScolarite(log.id, true)}
                            className="px-2 py-1 bg-univ-blue hover:bg-emerald-600 hover:text-white text-white text-[10px] font-bold rounded"
                          >
                            Approuver l'Heure
                          </button>
                        ) : (
                          <button
                            onClick={() => verifyPresenceLogByScolarite(log.id, false)}
                            className="px-2 py-1 bg-slate-100 text-slate-400 hover:bg-univ-red hover:text-white text-[10px] font-semibold rounded transition"
                          >
                            Invalider
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. CLASSES MANAGMENT */}
      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Filières creation form */}
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-blue">
              <FolderPlus size={18} />
              <h3 className="font-display font-bold text-slate-850">Nouvelle Filière Universitaire</h3>
            </div>
            <form onSubmit={handleAddNewFiliereSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Sigle / Nom de la filière *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: UIST, 2ITS, Génie Civil"
                  value={newFiliereName}
                  onChange={e => setNewFiliereName(e.target.value)}
                  className="w-full text-xs border rounded p-2"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Description</label>
                <textarea
                  placeholder="Ex: Institut spécialisé d'informatique"
                  value={newFiliereDesc}
                  onChange={e => setNewFiliereDesc(e.target.value)}
                  className="w-full text-xs border rounded p-2 h-16"
                />
              </div>
              <button type="submit" className="w-full py-2 bg-univ-blue text-white font-bold text-xs rounded hover:bg-slate-800 transition">
                Créer la Filière
              </button>
            </form>

            <div className="pt-3 border-t">
              <p className="text-xs font-semibold text-slate-650">Filières Enregistrées :</p>
              <div className="space-y-1 mt-2">
                {filieres.map(f => (
                  <div key={f.id} className="p-2 bg-slate-50 rounded text-xs">
                    <span className="font-bold text-univ-blue">{f.name}</span> — {f.description}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Classes Form */}
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-blue">
              <BookOpen size={18} />
              <h3 className="font-display font-bold text-slate-850">Niveau et Classe de Scolarité</h3>
            </div>
            <form onSubmit={handleAddNewClassSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Nom de la Classe *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: UIST - Licence 1"
                  value={newClassName}
                  onChange={e => setNewClassName(e.target.value)}
                  className="w-full text-xs border rounded p-2"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Associer à la filière *</label>
                <select
                  required
                  value={newClassFiliereId}
                  onChange={e => setNewClassFiliereId(e.target.value)}
                  className="w-full text-xs border rounded p-2 bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {filieres.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Frais Annuels de Scolarité (FCFA) *</label>
                <input
                  type="number"
                  required
                  value={newClassTuition}
                  onChange={e => setNewClassTuition(e.target.value)}
                  className="w-full text-xs border rounded p-2 font-mono"
                />
              </div>
              <button type="submit" className="w-full py-2 bg-univ-blue text-white font-bold text-xs rounded hover:bg-slate-800 transition">
                Ajouter la Classe
              </button>
            </form>

            <div className="pt-3 border-t">
              <p className="text-xs font-semibold text-slate-650">Niveaux Actifs :</p>
              <div className="space-y-1 mt-2">
                {classes.map(cl => {
                  const fil = filieres.find(f => f.id === cl.filiereId);
                  return (
                    <div key={cl.id} className="p-2 bg-slate-50 rounded text-xs flex justify-between">
                      <span>{cl.name} ({fil ? fil.name : 'N/A'})</span>
                      <strong className="font-mono text-univ-blue">{cl.tuitionFee.toLocaleString()} F</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. PV DE DELIBERATIONS (Procès-Verbal) */}
      {activeTab === 'pv_management' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Procès-Verbal de Délibération (Déclenchement & Publication)</h3>
              <p className="text-xs text-slate-500">Un Procès-Verbal récapitule les notes de classe, de devoirs et d'examens d'une classe pour en dégager les moyennes générales finales et les rangs.</p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500 font-bold whitespace-nowrap">Classe visée :</label>
              <select
                value={pvSelectedClassId}
                onChange={e => {
                  setPvSelectedClassId(e.target.value);
                  setIsPvPublished(false);
                }}
                className="text-xs border rounded p-2 bg-white"
              >
                {classes.map(cl => (
                  <option key={cl.id} value={cl.id}>{cl.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-dashed rounded-lg space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Publication officielle :</span>
              <span className={`inline-flex px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                isPvPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {isPvPublished ? 'DÉLIBÉRÉ & PUBLIÉ' : 'BROUILLON (REDUIT)'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => {
                  setIsPvPublished(true);
                  const result = notifyParentsForPublishedGrades(pvSelectedClassId);
                  console.info(`${result.count} parent(s) notifies pour la sortie des moyennes.`);
                  alert(`Procès Verbal pour la section d'études publié ! Les étudiants ont désormais accès au bulletin de notes si leur compte financier est soldé.`);
                }}
                className="px-4 py-1.5 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
              >
                Valider & Diffuser le PV
              </button>

              <button
                onClick={() => printElementById('pv-printable', 'Procès-verbal de délibération')}
                className="px-4 py-1.5 bg-slate-100 text-univ-dark hover:bg-slate-200 text-xs font-bold rounded-lg transition"
              >
                Imprimer PV (Format A4)
              </button>
              <button
                onClick={() => {
                  const rows = getSortedPVList(pvSelectedClassId).map(item => ({
                    Rang: item.rank,
                    Matricule: item.student.matricule,
                    Etudiant: item.student.name,
                    Moyenne: item.gpa,
                    Decision: item.gpa >= 10 ? 'Admis' : 'Ajourne'
                  }));
                  exportRowsToCsv('proces-verbal-uist', rows);
                }}
                className="px-4 py-1.5 bg-slate-100 text-univ-dark hover:bg-slate-200 text-xs font-bold rounded-lg transition"
              >
                Exporter CSV
              </button>
            </div>
          </div>

          {/* PV Sheet Table Grid */}
          <div id="pv-printable" className="overflow-x-auto border rounded-xl overflow-hidden mt-4">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase font-mono font-black text-center border-b">
                  <th className="py-3 text-left pl-3">Rang</th>
                  <th className="py-3 text-left">Étudiant</th>
                  <th className="py-3">Matricule</th>
                  {courses
                    .filter(c => c.classLevelId === pvSelectedClassId)
                    .map(c => (
                      <th key={c.id} className="py-3 px-1" title={c.name}>
                        {c.code} <span className="text-[9px] text-slate-400 block font-normal">Coef {c.coef}</span>
                      </th>
                    ))}
                  <th className="py-3 pr-3 font-bold text-univ-blue">Moyenne Générale / 20</th>
                </tr>
              </thead>
              <tbody>
                {getSortedPVList(pvSelectedClassId).length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-slate-400 italic">
                      Aucun étudiant inscrit dans ce niveau scolaire.
                    </td>
                  </tr>
                ) : (
                  getSortedPVList(pvSelectedClassId).map(item => {
                    const classCourses = courses.filter(c => c.classLevelId === pvSelectedClassId);
                    return (
                      <tr key={item.student.id} className="text-center font-medium border-b hover:bg-slate-50 last:border-0 height-10">
                        <td className="py-3 text-left pl-3">
                          <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-bold text-[10px] ${
                            item.rank === 1 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {item.rank}
                          </span>
                        </td>
                        <td className="py-3 text-left font-bold text-slate-800">{item.student.name}</td>
                        <td className="py-3 font-mono font-bold text-slate-500 text-[10px]">{item.student.matricule}</td>
                        {classCourses.map(c => {
                          const avg = getStudentCourseAverage(item.student.id, c.id);
                          return (
                            <td key={c.id} className={`py-3 font-mono ${avg < 10 ? 'text-univ-red font-bold' : 'text-slate-600'}`}>
                              {avg.toFixed(1)}
                            </td>
                          );
                        })}
                        <td className="py-3 pr-3 font-mono font-black text-sm text-univ-blue bg-blue-50/40">
                          {item.gpa.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
