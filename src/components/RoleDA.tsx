import { useState, FormEvent } from 'react';
import { Campus, AcademicDirector, Maquette, Student, Teacher, Course, ClassLevel, Schedule, Grade, Payment } from '../types';
import { GraduationCap, BookOpen, Calendar, DollarSign, Award, Users, CheckCircle2, AlertCircle, Plus, Eye, Download, UserPlus } from 'lucide-react';
import { printElementById } from '../utils/printDocument';
import { exportRowsToCsv, printHtmlDocument } from '../utils/exportDocument';

interface RoleDAProps {
  daId: string;
  campuses: Campus[];
  directors: AcademicDirector[];
  maquettes: Maquette[];
  students: Student[];
  teachers: Teacher[];
  courses: Course[];
  classes: ClassLevel[];
  schedules: Schedule[];
  grades: Grade[];
  payments: Payment[];
  createMaquette: (classLevelId: string, academicYearId: string, courses: { courseId: string; coef: number }[], authorDAId: string) => void;
  createSchedule: (scheduleData: Omit<Schedule, 'id'>) => any;
  assignTeacherToCourse: (scheduleId: string, teacherId: string) => void;
}

export default function RoleDA({
  daId,
  campuses,
  directors,
  maquettes,
  students,
  teachers,
  courses,
  classes,
  schedules,
  grades,
  payments,
  createMaquette,
  createSchedule,
  assignTeacherToCourse
}: RoleDAProps) {
  const currentDA = directors.find(d => d.id === daId);
  const matchedCampus = campuses.find(c => c.directorId === daId);

  const [activeTab, setActiveTab] = useState<'overview' | 'maquette_draft' | 'schedule' | 'students' | 'bulletins' | 'finances'>('overview');

  // New maquette state
  const [selectedClassForMaquette, setSelectedClassForMaquette] = useState('');
  const [maquetteCoursesList, setMaquetteCoursesList] = useState<{ courseId: string; coef: number }[]>([]);
  const [tempCourseId, setTempCourseId] = useState('');
  const [tempCoef, setTempCoef] = useState(1);

  // New schedule state
  const [schedClassId, setSchedClassId] = useState('');
  const [schedDay, setSchedDay] = useState<'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi'>('Lundi');
  const [schedStart, setSchedStart] = useState('08:00');
  const [schedEnd, setSchedEnd] = useState('10:00');
  const [schedCourseId, setSchedCourseId] = useState('');
  const [schedTeacherId, setSchedTeacherId] = useState('');
  const [schedRoom, setSchedRoom] = useState('');

  // Selected student for bulletin screen
  const [selectedStudentForBulletin, setSelectedStudentForBulletin] = useState<Student | null>(null);

  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Filters for student lists
  const [studentFilter, setStudentFilter] = useState<'all' | 'solded' | 'unpaid'>('all');

  const daStudents = students.filter(s => {
    // If DA is assigned to a campus, filter by campus when backend data provides the link.
    return true; 
  });

  const getFilteredStudents = () => {
    switch (studentFilter) {
      case 'solded':
        return daStudents.filter(s => s.isFullyPaid);
      case 'unpaid':
        return daStudents.filter(s => !s.isFullyPaid);
      default:
        return daStudents;
    }
  };

  // Finance computation
  const totalTuitionExpected = daStudents.reduce((sum, s) => sum + s.tuitionFee, 0);
  const totalTuitionCollected = daStudents.reduce((sum, s) => sum + s.amountPaid, 0);
  const recoveryRate = Math.round((totalTuitionCollected / (totalTuitionExpected || 1)) * 100);

  const getScheduleRows = () => schedules.map(sch => {
    const course = courses.find(c => c.id === sch.courseId);
    const teacher = teachers.find(t => t.id === sch.teacherId);
    const cls = classes.find(cl => cl.id === sch.classLevelId);
    return {
      Classe: cls?.name || '',
      Jour: sch.dayOfWeek,
      Horaire: `${sch.startTime} - ${sch.endTime}`,
      Matiere: course?.name || '',
      Enseignant: teacher?.name || '',
      Salle: sch.room
    };
  });

  const printSchedule = () => {
    const rows = getScheduleRows();
    printHtmlDocument('Emploi du temps', `
      <div class="header">
        <img class="logo" src="/logo/logo-UIST.png" alt="Logo UIST" />
        <div>
          <h2>Emploi du temps</h2>
          <p class="muted">Edition Direction Academique - ${new Date().toLocaleDateString()}</p>
        </div>
      </div>
      <table>
        <thead>
          <tr><th>Classe</th><th>Jour</th><th>Horaire</th><th>Matiere</th><th>Enseignant</th><th>Salle</th></tr>
        </thead>
        <tbody>
          ${rows.map(row => `<tr><td>${row.Classe}</td><td>${row.Jour}</td><td>${row.Horaire}</td><td>${row.Matiere}</td><td>${row.Enseignant}</td><td>${row.Salle}</td></tr>`).join('')}
        </tbody>
      </table>
    `, 'landscape');
  };

  const exportFilteredStudents = () => {
    exportRowsToCsv('liste-etudiants-da', getFilteredStudents().map(stud => ({
      Matricule: stud.matricule,
      Nom: stud.name,
      Classe: classes.find(cl => cl.id === stud.classLevelId)?.name || '',
      Parent: stud.parentName,
      Telephone: stud.phone,
      Paye: stud.amountPaid,
      Frais: stud.tuitionFee,
      Reste: Math.max(0, stud.tuitionFee - stud.amountPaid)
    })));
  };

  const addCourseToMaquetteDraft = () => {
    if (!tempCourseId) return;
    if (maquetteCoursesList.some(item => item.courseId === tempCourseId)) {
      alert('Cette matière est déjà renseignée.');
      return;
    }
    setMaquetteCoursesList(prev => [...prev, { courseId: tempCourseId, coef: Number(tempCoef) }]);
    setTempCourseId('');
    setTempCoef(1);
  };

  const handleCreateMaquetteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedClassForMaquette || maquetteCoursesList.length === 0) {
       setFormMsg({ type: 'error', text: 'Veuillez sélectionner une classe et intégrer au moins une matière.' });
       return;
    }
    createMaquette(selectedClassForMaquette, 'y2', maquetteCoursesList, daId);
    setFormMsg({ type: 'success', text: 'Maquette enregistrée avec succès sous statut PROJET. Envoyé au DG pour validation.' });
    setSelectedClassForMaquette('');
    setMaquetteCoursesList([]);
  };

  const handleCreateScheduleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!schedClassId || !schedCourseId || !schedTeacherId || !schedRoom) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    createSchedule({
      classLevelId: schedClassId,
      academicYearId: 'y2',
      dayOfWeek: schedDay,
      startTime: schedStart,
      endTime: schedEnd,
      courseId: schedCourseId,
      teacherId: schedTeacherId,
      room: schedRoom
    });
    alert('Créneau de cours enregistré et publié avec succès dans les emplois du temps !');
    setSchedRoom('');
  };

  // Grade utilities (Bulletin calculation)
  const computeStudentGPAForCourse = (studentId: string, courseId: string) => {
    const sGrade = grades.find(g => g.studentId === studentId && g.courseId === courseId);
    if (!sGrade) return null;
    
    // Average of class grades
    const classAvg = sGrade.classGrades.length > 0 
      ? sGrade.classGrades.reduce((a, b) => a + b, 0) / sGrade.classGrades.length
      : 10; // default to 10 if none entered

    const examGrade = sGrade.examGrade !== null ? sGrade.examGrade : 10;
    
    // If they had a 2nd session, keep that if it is better or as module avg
    let baseModuleAvg = classAvg * 0.4 + examGrade * 0.6;
    if (baseModuleAvg < 10 && sGrade.secondSessionGrade !== null) {
      // 2nd session grade becomes the final course grade or updates it
      baseModuleAvg = Math.max(baseModuleAvg, sGrade.secondSessionGrade);
    }
    return Number(baseModuleAvg.toFixed(2));
  };

  const calculateFullGPA = (studentId: string) => {
    const sClass = classes.find(cl => cl.id === students.find(s => s.id === studentId)?.classLevelId);
    const classCourses = courses.filter(c => c.classLevelId === sClass?.id);
    if (classCourses.length === 0) return 0;

    let weightedSum = 0;
    let coeffSum = 0;

    classCourses.forEach(c => {
      const semGPA = computeStudentGPAForCourse(studentId, c.id);
      if (semGPA !== null) {
        weightedSum += semGPA * (c.coef || 1);
        coeffSum += (c.coef || 1);
      }
    });

    return coeffSum > 0 ? Number((weightedSum / coeffSum).toFixed(2)) : 0;
  };

  return (
    <div className="space-y-6">
      {/* Academy Banner */}
      <div className="bg-gradient-to-r from-univ-dark to-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <span className="bg-univ-yellow text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Cabinet Académique
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Bienvenue, {currentDA ? currentDA.name : 'Directeur Académique'}</h1>
          <p className="text-slate-300 text-xs mt-1">
            🏢 Campus rattaché : <span className="text-white font-medium">{matchedCampus ? matchedCampus.name : 'Non affecté par le DG'}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['overview', 'maquette_draft', 'schedule', 'students', 'bulletins', 'finances'].map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab as any);
                if (tab !== 'bulletins') {
                  setSelectedStudentForBulletin(null);
                }
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-univ-blue text-white shadow' : 'bg-slate-800 hover:bg-slate-705 text-slate-350'
              }`}
            >
              {tab === 'overview' && 'Vue d\'Ensemble'}
              {tab === 'maquette_draft' && 'Rédiger Maquette'}
              {tab === 'schedule' && 'Emploi du Temps'}
              {tab === 'students' && 'Inscriptions'}
              {tab === 'bulletins' && 'Bulletins'}
              {tab === 'finances' && 'Suivi Scolarité & Finances'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tab Rendering */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="font-display font-semibold text-univ-dark text-lg">Activités Pédagogiques Clés</h3>
              <p className="text-xs text-slate-500">Actions prioritaires à coordonner sur votre pavillon réceptif.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div onClick={() => setActiveTab('maquette_draft')} className="cursor-pointer p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-100 transition-all flex flex-col gap-2">
                  <BookOpen className="text-univ-blue" size={24} />
                  <h4 className="font-semibold text-sm text-slate-800">Écriture Maquettes</h4>
                  <p className="text-[11px] text-slate-500">Définir les programmes et coefficients semestriels.</p>
                </div>

                <div onClick={() => setActiveTab('schedule')} className="cursor-pointer p-4 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-100 transition-all flex flex-col gap-2">
                  <Calendar className="text-amber-600" size={24} />
                  <h4 className="font-semibold text-sm text-slate-800">Calendrier des Salles</h4>
                  <p className="text-[11px] text-slate-500">Planifier les cours et horaires des enseignants rattachés.</p>
                </div>

                <div onClick={() => setActiveTab('bulletins')} className="cursor-pointer p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 transition-all flex flex-col gap-2">
                  <Award className="text-emerald-600" size={24} />
                  <h4 className="font-semibold text-sm text-slate-800">Bulletins de Notes</h4>
                  <p className="text-[11px] text-slate-500">Consulter les PV de moyennes et rapports finaux.</p>
                </div>
              </div>
            </div>

            {/* Quick schedule view */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <h3 className="font-display font-semibold text-slate-800">Planning & Affectations de Cours</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-medium">
                      <th className="pb-2">Classe</th>
                      <th className="pb-2">Jour</th>
                      <th className="pb-2">Horaire</th>
                      <th className="pb-2">Matière</th>
                      <th className="pb-2">Enseignant Titulaire</th>
                      <th className="pb-2">Salle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {schedules.map(sch => {
                      const course = courses.find(c => c.id === sch.courseId);
                      const teacher = teachers.find(t => t.id === sch.teacherId);
                      const cls = classes.find(cl => cl.id === sch.classLevelId);
                      return (
                        <tr key={sch.id} className="hover:bg-slate-50">
                          <td className="py-2.5 text-slate-700">{cls ? cls.name : 'N/A'}</td>
                          <td className="py-2.5 font-semibold text-slate-800">{sch.dayOfWeek}</td>
                          <td className="py-2.5 text-slate-500">{sch.startTime} - {sch.endTime}</td>
                          <td className="py-2.5 text-univ-blue">{course ? course.name : 'Indéfini'}</td>
                          <td className="py-2.5">
                            <select
                              defaultValue={sch.teacherId}
                              onChange={e => assignTeacherToCourse(sch.id, e.target.value)}
                              className="text-[11px] border border-slate-200 rounded bg-white p-1"
                            >
                              <option value="">Attribuer un prof</option>
                              {teachers.map(t => (
                                <option key={t.id} value={t.id}>{t.name}</option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 font-mono text-slate-600">{sch.room}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick info card */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="font-display font-semibold text-univ-dark">Contrôle Financier Scolarité</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Estimé attendu :</span>
                  <span className="font-bold text-slate-800 font-mono">{totalTuitionExpected.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-xs border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Perçu encaissé :</span>
                  <span className="font-bold text-emerald-600 font-mono">{totalTuitionCollected.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Taux de Recouvrement :</span>
                  <span className="font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">{recoveryRate}%</span>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('finances')}
                className="w-full mt-2 py-2 text-xs font-semibold text-center text-univ-dark bg-slate-100 hover:bg-univ-blue hover:text-white rounded-lg transition-all border border-slate-200/50"
              >
                Accéder au rapport complet
              </button>
            </div>

            {/* Teaching Personnel */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <h3 className="font-display font-semibold text-univ-dark">Liste des Salariés Enseignants</h3>
              <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {teachers.map(teacher => (
                  <div key={teacher.id} className="py-2 flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-semibold text-slate-850">{teacher.name}</h4>
                      <p className="text-slate-500 font-mono text-[10px]">{teacher.email}</p>
                    </div>
                    <span className="bg-green-50 text-green-700 px-1.5 py-0.5 rounded text-[10px]">
                      {teacher.hourlyRate.toLocaleString()} F/h
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Draft Maquette tab */}
      {activeTab === 'maquette_draft' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-lg text-slate-800">Rédaction de Maquette Académique</h3>
            <p className="text-xs text-slate-500">
              Définir les matières constitutives d'un niveau ainsi que leurs coefficients. Une fois la maquette enregistrée, elle apparaît en statut "PROJET" (draft) et doit être approuvée par le Directeur Général pour être opérationnelle.
            </p>

            {formMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 text-xs rounded">
                {formMsg.text}
              </div>
            )}

            <form onSubmit={handleCreateMaquetteSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Classe level visé *</label>
                <select
                  required
                  value={selectedClassForMaquette}
                  onChange={e => setSelectedClassForMaquette(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 bg-white"
                >
                  <option value="">-- Sélectionner la Classe --</option>
                  {classes.map(cl => (
                    <option key={cl.id} value={cl.id}>{cl.name}</option>
                  ))}
                </select>
              </div>

              {/* Add courses widget */}
              <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 space-y-3">
                <h4 className="font-semibold text-sm text-slate-705">Ajouter des Matières à la Maquette</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Saisie de matière</label>
                    <select
                      value={tempCourseId}
                      onChange={e => setTempCourseId(e.target.value)}
                      className="w-full text-sm border border-slate-200 rounded-lg bg-white p-2"
                    >
                      <option value="">-- Choisir un cours --</option>
                      {courses.map(c => (
                        <option key={c.id} value={c.id}>
                          [{c.code}] {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Coefficient</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={tempCoef}
                        onChange={e => setTempCoef(Number(e.target.value))}
                        className="w-16 text-sm border border-slate-200 rounded-lg bg-white p-1.5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={addCourseToMaquetteDraft}
                        className="grow py-1 px-3 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
                      >
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>

                {/* Courses listed */}
                {maquetteCoursesList.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200/55 space-y-2">
                    <p className="text-xs font-semibold text-slate-600">Liste des matières définies :</p>
                    <div className="space-y-1">
                      {maquetteCoursesList.map((item, idx) => {
                        const originalCourse = courses.find(c => c.id === item.courseId);
                        return (
                          <div key={idx} className="flex justify-between items-center text-xs bg-white border border-slate-100 p-2 rounded">
                            <span className="font-mono text-slate-700">
                              [{originalCourse?.code || 'INF'}] {originalCourse?.name || item.courseId}
                            </span>
                            <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">
                              Coef {item.coef}
                            </span>
                            <button
                              type="button"
                              onClick={() => setMaquetteCoursesList(prev => prev.filter((_, i) => i !== idx))}
                              className="text-univ-red hover:underline text-[10px]"
                            >
                              Retirer
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-univ-blue hover:bg-emerald-600 hover:text-white text-white text-xs font-bold rounded-lg transition-all"
              >
                Soumettre le projet de maquette au DG
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-semibold text-univ-dark">Statut des Maquettes</h3>
            <div className="space-y-3">
              {maquettes.map(m => {
                const targetCl = classes.find(cl => cl.id === m.classLevelId);
                return (
                  <div key={m.id} className="p-3 bg-slate-50 rounded-lg text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="font-semibold text-slate-800">{targetCl?.name}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        m.status === 'validated' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {m.status === 'validated' ? 'OFFICIEL' : 'PROJET'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono">Nombre de matières: {m.courses.length}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Timetable planner */}
      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Générateur d'Emploi du Temps</h3>
            <p className="text-xs text-slate-500">Planifier des heures de cours, attribuer des professeurs et bloquer des salles.</p>
            
            <form onSubmit={handleCreateScheduleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Classe de l'étudiant *</label>
                <select
                  required
                  value={schedClassId}
                  onChange={e => setSchedClassId(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {classes.map(cl => (
                    <option key={cl.id} value={cl.id}>{cl.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Jour de la semaine *</label>
                <select
                  value={schedDay}
                  onChange={e => setSchedDay(e.target.value as any)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                >
                  {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Heure de Début *</label>
                <input
                  type="text"
                  placeholder="Ex: 08:30"
                  required
                  value={schedStart}
                  onChange={e => setSchedStart(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Heure de Fin *</label>
                <input
                  type="text"
                  placeholder="Ex: 11:30"
                  required
                  value={schedEnd}
                  onChange={e => setSchedEnd(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Matière programmée *</label>
                <select
                  required
                  value={schedCourseId}
                  onChange={e => setSchedCourseId(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                >
                  <option value="">Quel cours ?</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>[{c.code}] {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Professeur Attribué *</label>
                <select
                  required
                  value={schedTeacherId}
                  onChange={e => setSchedTeacherId(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                >
                  <option value="">Sélectionner l'Enseignant...</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Salle attribuée ou distanciel *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Salle 204, Amphi A"
                  value={schedRoom}
                  onChange={e => setSchedRoom(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white"
                />
              </div>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-univ-blue text-white hover:bg-slate-800 text-xs font-bold rounded-lg transition-all"
                >
                  Enregistrer et publier le créneau horaire
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="font-display font-semibold text-univ-dark">Contrôle de Calendrier</h3>
            <p className="text-xs text-slate-500">Un calendrier unifié sera proposé aux étudiants et parents d'élèves en temps réel.</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={printSchedule} className="px-3 py-1.5 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition">A4</button>
              <button onClick={() => exportRowsToCsv('emploi-du-temps-uist', getScheduleRows())} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 transition">CSV</button>
            </div>
            <div className="space-y-2 max-h-[350px] overflow-y-auto">
              {schedules.map(sch => {
                const mappedCourse = courses.find(c => c.id === sch.courseId);
                const mappedTeacher = teachers.find(t => t.id === sch.teacherId);
                const classObj = classes.find(cl => cl.id === sch.classLevelId);
                return (
                  <div key={sch.id} className="p-2.5 bg-slate-50 border border-slate-100 rounded text-[11px] space-y-1">
                    <div className="flex justify-between font-bold">
                      <span className="text-univ-blue">{classObj?.name}</span>
                      <span>{sch.dayOfWeek}</span>
                    </div>
                    <p className="text-slate-800 font-medium">Matière: {mappedCourse?.name}</p>
                    <p className="text-slate-500">Vol Horaire: {sch.startTime} - {sch.endTime}</p>
                    <p className="text-slate-600">Prof: {mappedTeacher?.name}</p>
                    <p className="text-[10px] text-slate-400">Emplacement: {sch.room}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Registrations list */}
      {activeTab === 'students' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Vérification des Étudiants et Bulletins</h3>
              <p className="text-xs text-slate-500">Liste des étudiants de l'établissement sous votre autorité académique.</p>
            </div>
            
            <div className="flex flex-wrap gap-2 bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => setStudentFilter('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${studentFilter === 'all' ? 'bg-white text-univ-blue shadow-sm' : 'text-slate-600'}`}
              >
                Tous ({daStudents.length})
              </button>
              <button
                onClick={() => setStudentFilter('solded')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${studentFilter === 'solded' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-600'}`}
              >
                Soldé ({daStudents.filter(s => s.isFullyPaid).length})
              </button>
              <button
                onClick={() => setStudentFilter('unpaid')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${studentFilter === 'unpaid' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-600'}`}
              >
                À Recouvrer ({daStudents.filter(s => !s.isFullyPaid).length})
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportFilteredStudents}
              className="px-3 py-1.5 bg-slate-100 hover:bg-univ-blue hover:text-white text-xs font-bold rounded-lg transition"
            >
              Exporter la liste CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-210 text-slate-550 font-bold uppercase">
                  <th className="py-2.5">Matricule</th>
                  <th className="py-2.5">Nom complet</th>
                  <th className="py-2.5">Classe</th>
                  <th className="py-2.5">Parent d'élève</th>
                  <th className="py-2.5">Téléphone</th>
                  <th className="py-2.5">Scolarité Payée</th>
                  <th className="py-2.5">Statut Compte</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredStudents().map(stud => {
                  const studClass = classes.find(cl => cl.id === stud.classLevelId);
                  return (
                    <tr key={stud.id} className="hover:bg-slate-50">
                      <td className="py-3 font-semibold text-slate-800 font-mono text-[11px]">{stud.matricule}</td>
                      <td className="py-3 font-bold text-slate-800 text-sm">{stud.name}</td>
                      <td className="py-3 text-slate-600 font-medium">{studClass ? studClass.name : 'N/A'}</td>
                      <td className="py-3 text-slate-600">
                        <span className="block font-semibold">{stud.parentName}</span>
                        <span className="text-[10px] text-slate-500">{stud.parentEmail}</span>
                      </td>
                      <td className="py-3 text-slate-500 font-mono text-[11px]">{stud.phone}</td>
                      <td className="py-3 font-mono">
                        <span className="block font-semibold">{stud.amountPaid.toLocaleString()} / {stud.tuitionFee.toLocaleString()} F</span>
                        <span className={`text-[10px] font-bold ${stud.isFullyPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {stud.isFullyPaid ? '✓ Soldé le compte de frais' : '⚠️ Reste : ' + (stud.tuitionFee - stud.amountPaid).toLocaleString() + ' F'}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="bg-emerald-55 text-emerald-800 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded">
                          Compte Actif
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => {
                            setSelectedStudentForBulletin(stud);
                            setActiveTab('bulletins');
                          }}
                          className="px-2 py-1 bg-slate-100 hover:bg-univ-blue hover:text-white text-slate-700 transition rounded-lg text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          <Eye size={12} />
                          <span>Voir Bulletin</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bulletins View */}
      {activeTab === 'bulletins' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-800">Visualiseur de Bulletins d'Évaluation</h3>
          <p className="text-xs text-slate-500">Pour éditer un bulletin, sélectionnez d'abord un étudiant dans le tableau ci-dessous.</p>

          {!selectedStudentForBulletin ? (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-600">Sélectionnez l'étudiant à évaluer :</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {daStudents.map(s => {
                  const sClass = classes.find(cl => cl.id === s.classLevelId);
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSelectedStudentForBulletin(s)}
                      className="cursor-pointer p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 rounded-xl transition flex justify-between items-center"
                    >
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">{s.name}</h4>
                        <p className="text-xs text-slate-500 font-mono">{s.matricule} • {sClass ? sClass.name : 'N/A'}</p>
                        <p className={`text-[10px] font-mono mt-1 ${s.isFullyPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {s.isFullyPaid ? '✓ Finance à jour' : '⚠️ Scolarité incomplète'}
                        </p>
                      </div>
                      <ChevronRightIcon />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <button
                  onClick={() => setSelectedStudentForBulletin(null)}
                  className="text-xs font-bold text-univ-blue hover:underline"
                >
                  ← Retour à la liste d'étudiants
                </button>

                <button
                  onClick={() => printElementById('bulletin_pdf_area', 'Bulletin de notes')}
                  className="px-3 py-1.5 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition inline-flex items-center gap-1.5"
                >
                  <Download size={14} />
                  <span>Imprimer le Bulletin (PDF)</span>
                </button>
              </div>

              {/* Printable Area structured like a formal PDF Bulletin */}
              <div id="bulletin_pdf_area" className="border-4 border-double border-univ-dark p-6 max-w-2xl mx-auto space-y-6 bg-white shadow-md text-univ-dark font-sans">
                {/* Header of Bulletin */}
                <div className="flex justify-between items-start text-xs font-serif leading-tight">
                  <div className="text-center w-1/3 border-r border-dashed border-slate-300 pr-2">
                    <h5 className="font-bold uppercase tracking-wider text-[11px] text-univ-blue">REPUBLIQUE DE CÔTE D'IVOIRE</h5>
                    <p className="text-[8px] text-slate-500">Ministère de l'Enseignement Supérieur, de la Recherche et de l'Innovation</p>
                    <div className="my-1 border-b w-10 mx-auto"></div>
                    <p className="text-[10px] font-bold italic">Université UIST</p>
                  </div>

                  <div className="text-center w-1/3">
                    <img src="/logo/logo-UIST.png" alt="Logo UIST" className="h-14 object-contain mx-auto mb-1" />
                    <span className="text-[9px] font-mono block">Plateforme Académique</span>
                  </div>

                  <div className="text-right w-1/3 border-l border-dashed border-slate-300 pl-2 text-[10px]">
                    <p className="font-bold">Année Académique : 2025-2026</p>
                    <p>Semestre : Premier & Second</p>
                    <p className="font-mono text-[9px] text-slate-500">Généré le: {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="text-center bg-univ-blue text-white py-1 text-sm font-bold tracking-widest uppercase">
                  BULLETIN TRIMESTRIEL DE NOTES ET DE SYSTEMES
                </div>

                {/* Student Info in bulletin info box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded border border-slate-200">
                  <div className="space-y-1">
                    <p><span className="text-slate-500">Nom de l'Étudiant :</span> <strong className="text-slate-905">{selectedStudentForBulletin.name}</strong></p>
                    <p><span className="text-slate-500">Matricule :</span> <strong className="font-mono">{selectedStudentForBulletin.matricule}</strong></p>
                    <p>
                      <span className="text-slate-500">Classe / Section :</span> 
                      <strong> {classes.find(cl => cl.id === selectedStudentForBulletin.classLevelId)?.name}</strong>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p><span className="text-slate-500">Responsable / Tuteur :</span> <strong>{selectedStudentForBulletin.parentName}</strong></p>
                    <p><span className="text-slate-500">Téléphone Parent :</span> <span className="font-mono">{selectedStudentForBulletin.parentPhone}</span></p>
                    <p>
                      <span className="text-slate-500">Statut Financier :</span> 
                      <strong className={selectedStudentForBulletin.isFullyPaid ? 'text-emerald-700' : 'text-amber-700'}>
                        {selectedStudentForBulletin.isFullyPaid ? 'SOLDÉ / PRÉ-INSCRIT' : 'RECOUVREMENT HORS DÉLAIS'}
                      </strong>
                    </p>
                  </div>
                </div>

                {/* Grade evaluation sheet list */}
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 uppercase font-mono font-bold text-center border-y border-univ-dark">
                      <th className="py-2 text-left pl-2">Matière / Cours</th>
                      <th className="py-2">Coef</th>
                      <th className="py-2">Note de Classe (Avg)</th>
                      <th className="py-2">Note Examen</th>
                      <th className="py-2">Moyenne Finale</th>
                      <th className="py-2">Mention / Obs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses
                      .filter(c => c.classLevelId === selectedStudentForBulletin.classLevelId)
                      .map(course => {
                        const sGrade = grades.find(g => g.studentId === selectedStudentForBulletin.id && g.courseId === course.id);
                        
                        // Calculating classavg
                        const classAvg = sGrade && sGrade.classGrades.length > 0
                          ? sGrade.classGrades.reduce((a,b)=>a+b,0) / sGrade.classGrades.length
                          : 10;
                        const examVal = sGrade ? sGrade.examGrade : 10;
                        const moduleFinal = computeStudentGPAForCourse(selectedStudentForBulletin.id, course.id) || 10;

                        let mention = 'Passable';
                        if (moduleFinal >= 16) mention = 'Très Bien';
                        else if (moduleFinal >= 14) mention = 'Bien';
                        else if (moduleFinal >= 12) mention = 'Assez Bien';
                        else if (moduleFinal < 10) mention = 'Échec (Ado 2e Session)';

                        return (
                          <tr key={course.id} className="text-center border-b border-slate-150 hover:bg-slate-50/50">
                            <td className="py-2.5 text-left pl-2 font-medium text-slate-800">
                              <span className="block font-semibold">{course.name}</span>
                              <span className="text-[9px] text-slate-500 font-mono">{course.code} • {course.credits} Crédits</span>
                            </td>
                            <td className="py-2.5 font-mono">{course.coef}</td>
                            <td className="py-2.5 font-mono text-slate-500">{classAvg.toFixed(2)} / 20</td>
                            <td className="py-2.5 font-mono">{examVal !== null ? examVal + ' / 20' : 'En attente'}</td>
                            <td className="py-2.5 font-mono font-bold text-univ-blue">{moduleFinal.toFixed(2)} / 20</td>
                            <td className="py-2.5 font-semibold text-slate-600 italic">{mention}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>

                {/* Bottom summaries */}
                <div className="flex justify-between items-center pt-4 border-t border-univ-dark text-xs">
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-mono">Performance Trimestrielle</p>
                    <p className="text-lg font-black text-univ-blue mt-1">
                      Moyenne générale de classe : {calculateFullGPA(selectedStudentForBulletin.id)} / 20
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <p className="font-bold text-slate-800">Directeur Académique</p>
                    <p className="text-[10px] text-slate-500 italic">Signature & Sceau Officiel de l'Université</p>
                    <div className="h-10 mt-2 bg-slate-50 w-32 border border-dashed rounded flex items-center justify-center text-[10px] font-serif text-slate-400">
                      [ Sceau UIST ]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Finances Tab */}
      {activeTab === 'finances' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-800">Suivi Global de Scolarité & Finances</h3>
          <p className="text-xs text-slate-500">Vue financière consolidée sous votre pavillon universitaire de l'UIST.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Inscriptions Encaissées</span>
                <h4 className="text-2xl font-black font-mono mt-1">{totalTuitionCollected.toLocaleString()} F</h4>
              </div>
              <DollarSign className="text-emerald-500" />
            </div>

            <div className="p-4 bg-slate-50 border rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Frais de Scolarité Restants</span>
                <h4 className="text-2xl font-black font-mono mt-1">{(totalTuitionExpected - totalTuitionCollected).toLocaleString()} F</h4>
              </div>
              <AlertCircle className="text-univ-red" />
            </div>

            <div className="p-4 bg-slate-50 border rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Taux de Pénétration Financière</span>
                <h4 className="text-2xl font-black font-mono mt-1">{recoveryRate}%</h4>
              </div>
              <CheckCircle2 className="text-univ-blue" />
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold text-sm text-slate-700 mb-2">Historique des Versements Reçus</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border">
                <thead>
                  <tr className="bg-slate-55 text-slate-600 font-bold uppercase">
                    <th className="py-2 pl-2">Reçu N°</th>
                    <th className="py-2">Date</th>
                    <th className="py-2">Étudiant</th>
                    <th className="py-2">Montant</th>
                    <th className="py-2">Mode de paiement</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-650">
                  {payments.map(pay => {
                    const studentName = students.find(s => s.id === pay.studentId)?.name || 'Étudiant inconnu';
                    return (
                      <tr key={pay.id} className="hover:bg-slate-50">
                        <td className="py-2.5 pl-2 font-mono font-bold text-univ-blue">{pay.receiptNumber}</td>
                        <td className="py-2.5 font-mono">{pay.date}</td>
                        <td className="py-2.5 font-semibold text-slate-805">{studentName}</td>
                        <td className="py-2.5 font-mono font-bold">{pay.amount.toLocaleString()} FCFA</td>
                        <td className="py-2.5">
                          <span className="bg-amber-50 text-amber-805 font-bold px-1.5 py-0.5 rounded text-[10px]">
                            {pay.paymentMode}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  );
}
