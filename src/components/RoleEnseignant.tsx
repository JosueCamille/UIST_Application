import { useState, FormEvent } from 'react';
import { Teacher, Course, Student, Grade, PresenceLog, Schedule, ClassLevel, CourseFile } from '../types';
import { BookOpen, UserCheck, Calendar, Clock, Lock, Upload, Save, FileDown, CheckCircle2, AlertCircle } from 'lucide-react';
import { downloadTextFile } from '../utils/exportDocument';

interface RoleEnseignantProps {
  teacherId: string;
  teachers: Teacher[];
  courses: Course[];
  students: Student[];
  grades: Grade[];
  presenceLogs: PresenceLog[];
  schedules: Schedule[];
  classes: ClassLevel[];
  courseFiles: CourseFile[];
  saveGrades: (courseId: string, gradeEdits: any[]) => void;
  submitGradesFinal: (courseId: string) => void;
  handleTeacherPointage: (teacherId: string, courseId: string, hours: number) => { success: boolean; log?: PresenceLog };
  uploadCourseFile: (teacherId: string, courseId: string, title: string, description: string, fileName: string) => void;
}

export default function RoleEnseignant({
  teacherId,
  teachers,
  courses,
  students,
  grades,
  presenceLogs,
  schedules,
  classes,
  courseFiles,
  saveGrades,
  submitGradesFinal,
  handleTeacherPointage,
  uploadCourseFile
}: RoleEnseignantProps) {
  const currentTeacher = teachers.find(t => t.id === teacherId);
  const [activeTab, setActiveTab] = useState<'students' | 'grades' | 'pointage' | 'schedule' | 'upload_files'>('students');

  // Grades entry states
  const [selectedCourseForGrades, setSelectedCourseForGrades] = useState('');
  const [editGradesState, setEditGradesState] = useState<{ [studentId: string]: { classNotesText: string; examNoteText: string; secondSessionText: string } }>({});

  // Pointage states
  const [pointageCourseId, setPointageCourseId] = useState('');
  const [pointageHours, setPointageHours] = useState('3');

  // Course file states
  const [fileCourseId, setFileCourseId] = useState('');
  const [fileTitle, setFileTitle] = useState('');
  const [fileDescription, setFileDescription] = useState('');
  const [simulatedFileName, setSimulatedFileName] = useState('');

  // Computations
  const activeTeacherSchedules = schedules.filter(sch => sch.teacherId === teacherId);
  const activeTeacherCourses = courses.filter(c => activeTeacherSchedules.some(sch => sch.courseId === c.id));

  const teacherLogs = presenceLogs.filter(l => l.teacherId === teacherId);
  const validatedHours = teacherLogs.filter(l => l.verifiedByScolarite).reduce((sum, l) => sum + l.hours, 0);
  const pendingHours = teacherLogs.filter(l => !l.verifiedByScolarite).reduce((sum, l) => sum + l.hours, 0);

  // Initialize grade entry sheet for selected course
  const initGradesFormForCourse = (courseId: string) => {
    setSelectedCourseForGrades(courseId);
    const courseGrades = grades.filter(g => g.courseId === courseId);
    const formState: typeof editGradesState = {};
    
    courseGrades.forEach(g => {
      formState[g.studentId] = {
        classNotesText: g.classGrades.join(', '),
        examNoteText: g.examGrade !== null ? String(g.examGrade) : '',
        secondSessionText: g.secondSessionGrade !== null ? String(g.secondSessionGrade) : ''
      };
    });
    setEditGradesState(formState);
  };

  // Live average calculator helper
  const calculateLiveModuleAverage = (classNotesStr: string, examStr: string, secondSessionStr: string) => {
    // parse classnotes
    const notes = classNotesStr.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n) && n !== 0);
    const classAvg = notes.length > 0 ? notes.reduce((a, b) => a + b, 0) / notes.length : 10;
    
    const examNote = examStr !== '' ? Number(examStr) : null;
    if (examNote === null) return { value: null, isSecondSessionNeeded: false };

    let finalAvg = classAvg * 0.4 + examNote * 0.6;
    let isSecondNeeded = finalAvg < 10;

    if (isSecondNeeded && secondSessionStr !== '') {
      const secondVal = Number(secondSessionStr);
      if (!isNaN(secondVal)) {
        finalAvg = Math.max(finalAvg, secondVal);
      }
    }

    return {
      value: Number(finalAvg.toFixed(2)),
      isSecondSessionNeeded: isSecondNeeded
    };
  };

  const handleSaveGradesAction = () => {
    if (!selectedCourseForGrades) return;

    // Convert string inputs to array / numbers and push to state store
    const payload = Object.keys(editGradesState).map(stId => {
      const form = editGradesState[stId];
      const classNotesArr = form.classNotesText.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n));
      const examVal = form.examNoteText !== '' ? Number(form.examNoteText) : null;
      const secondVal = form.secondSessionText !== '' ? Number(form.secondSessionText) : null;

      return {
        studentId: stId,
        classGrades: classNotesArr,
        examGrade: examVal,
        secondSessionGrade: secondVal
      };
    });

    saveGrades(selectedCourseForGrades, payload);
    alert('Modifications enregistrées comme Brouillon de notes !');
  };

  const handleLockGradesAction = () => {
    if (!selectedCourseForGrades) return;
    const confirmLock = window.confirm("ATTENTION : Après soumission définitive, vous ne pourrez plus apporter de modifications à ces notes. Souhaitez-vous verrouiller les résultats ?");
    if (!confirmLock) return;

    // Save current states first
    handleSaveGradesAction();
    // Trigger submission
    submitGradesFinal(selectedCourseForGrades);
    alert('Notes officiellement publiées et verrouillées ! Rapport envoyé à la scolarité.');
  };

  const handlePointageSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pointageCourseId) return;

    const res = handleTeacherPointage(teacherId, pointageCourseId, Number(pointageHours));
    if (res.success) {
      alert(`Pointage enregistré ! ${pointageHours} heures déclarées en attente de visa.`);
      setPointageHours('3');
    }
  };

  const handleFileUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fileCourseId || !fileTitle || !simulatedFileName) return;

    uploadCourseFile(teacherId, fileCourseId, fileTitle, fileDescription, simulatedFileName);
    alert(`Le fichier de cours "${simulatedFileName}" a été mis en ligne avec succès pour vos élèves !`);
    setFileTitle('');
    setFileDescription('');
    setSimulatedFileName('');
  };

  return (
    <div className="space-y-6">
      {/* Teacher Hub Header */}
      <div className="bg-gradient-to-r from-univ-dark to-slate-800 text-white border border-slate-700/85 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-univ-yellow text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Espace Enseignant
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Professeur, {currentTeacher ? currentTeacher.name : 'Enseignant Titulaire'}</h1>
          <p className="text-slate-300 text-xs mt-1">Saisie des évaluations trimestrielles, pointage des heures de cours délivrées, mise à disposition de matériel.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['students', 'grades', 'pointage', 'schedule', 'upload_files'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-univ-blue text-white shadow-sm' : 'bg-slate-700 hover:bg-slate-650 text-slate-300'
              }`}
            >
              {tab === 'students' && 'Mes Étudiants'}
              {tab === 'grades' && 'Saisie des Notes'}
              {tab === 'pointage' && 'Clock-in / Émargements'}
              {tab === 'schedule' && 'Mon Planning'}
              {tab === 'upload_files' && 'Partager Ressources'}
            </button>
          ))}
        </div>
      </div>

      {/* Mes étudiants */}
      {activeTab === 'students' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-semibold text-lg text-slate-800">Liste des étudiants inscrits à vos cours</h3>
          <p className="text-xs text-slate-500">Registre des élèves inscrits aux filières et cours que vous animez ce trimestre.</p>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b font-bold text-slate-400 uppercase">
                  <th className="py-2.5">Matricule</th>
                  <th className="py-2.5">Nom complet</th>
                  <th className="py-2.5">Classe</th>
                  <th className="py-2.5">Cours Communs</th>
                  <th className="py-2.5">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map(s => {
                  const sClass = classes.find(cl => cl.id === s.classLevelId);
                  const coursesAssigned = activeTeacherCourses.filter(c => c.classLevelId === s.classLevelId);
                  if (coursesAssigned.length === 0) return null; // not in their program
                  
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 font-medium">
                      <td className="py-2.5 font-mono text-slate-500">{s.matricule}</td>
                      <td className="py-2.5 font-bold text-slate-800 text-sm">{s.name}</td>
                      <td className="py-2.5 text-slate-600">{sClass?.name}</td>
                      <td className="py-2.5 text-univ-blue font-semibold">
                        {coursesAssigned.map(c => c.name).join(', ')}
                      </td>
                      <td className="py-2.5">
                        <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                          Inscrit actif
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Saisie des notes */}
      {activeTab === 'grades' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-display font-semibold text-lg text-slate-800">Saisie et Contrôle des Évaluations</h3>
              <p className="text-xs text-slate-500">Moyenne module = Note Classe * 0.4 + Examen * 0.6. Si Moyenne &lt; 10, la case 2e session s'active conformément aux règles.</p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-550">Cours Actif :</label>
              <select
                value={selectedCourseForGrades}
                onChange={e => initGradesFormForCourse(e.target.value)}
                className="text-xs border rounded p-2 bg-slate-50 font-semibold text-slate-705"
              >
                <option value="">-- Choisir une matière --</option>
                {activeTeacherCourses.map(c => (
                  <option key={c.id} value={c.id}>
                    [{c.code}] {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedCourseForGrades ? (
            <div className="space-y-4">
              {/* Check if already submitted and locked */}
              {grades.some(g => g.courseId === selectedCourseForGrades && g.isSubmitted) && (
                <div className="p-3 bg-amber-50 text-amber-800 border-l-4 border-amber-600 rounded text-xs flex items-center gap-2">
                  <Lock size={16} />
                  <span>Notes verrouillées. Les délibérations de cette matière ont été soumises au secrétariat permanent et ne peuvent plus être modifiées.</span>
                </div>
              )}

              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-500 font-bold uppercase text-center pb-2">
                      <th className="py-3 text-left pl-3">Étudiant</th>
                      <th className="py-3">Notes de Classe (séparer par virgule)</th>
                      <th className="py-3">Note Examen (/20)</th>
                      <th className="py-3 bg-blue-50/50">Moyenne Finale estimée</th>
                      <th className="py-3">Rattrapage (2ème Session)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students
                      .filter(s => {
                        const targetCl = courses.find(c => c.id === selectedCourseForGrades)?.classLevelId;
                        return s.classLevelId === targetCl;
                      })
                      .map(stud => {
                        const gState = editGradesState[stud.id] || { classNotesText: '', examNoteText: '', secondSessionText: '' };
                        const calculation = calculateLiveModuleAverage(gState.classNotesText, gState.examNoteText, gState.secondSessionText);
                        const isLocked = grades.find(g => g.studentId === stud.id && g.courseId === selectedCourseForGrades)?.isSubmitted;

                        return (
                          <tr key={stud.id} className="border-b last:border-0 hover:bg-slate-50/50 text-center font-medium">
                            <td className="py-3 text-left pl-3 font-bold text-slate-800">{stud.name}</td>
                            
                            <td className="py-3">
                              <input
                                type="text"
                                disabled={isLocked}
                                placeholder="E.g., 12, 14, 15"
                                value={gState.classNotesText}
                                onChange={e => setEditGradesState(prev => ({
                                  ...prev,
                                  [stud.id]: { ...prev[stud.id], classNotesText: e.target.value }
                                }))}
                                className="w-32 text-center text-xs border rounded p-1 font-mono disabled:opacity-55"
                              />
                            </td>

                            <td className="py-3">
                              <input
                                type="number"
                                min="0"
                                max="20"
                                disabled={isLocked}
                                placeholder="e.g, 11"
                                value={gState.examNoteText}
                                onChange={e => setEditGradesState(prev => ({
                                  ...prev,
                                  [stud.id]: { ...prev[stud.id], examNoteText: e.target.value }
                                }))}
                                className="w-16 text-center text-xs border rounded p-1 font-mono disabled:opacity-55"
                              />
                            </td>

                            <td className="py-3 font-bold text-univ-blue font-mono text-sm bg-blue-50/20">
                              {calculation.value !== null ? calculation.value.toFixed(2) + ' / 20' : 'Incomplet'}
                            </td>

                            <td className="py-3">
                              <div className="flex justify-center items-center gap-1">
                                {calculation.isSecondSessionNeeded ? (
                                  <>
                                    <input
                                      type="number"
                                      min="0"
                                      max="20"
                                      disabled={isLocked}
                                      placeholder="Saisie 2e Sess"
                                      value={gState.secondSessionText}
                                      onChange={e => setEditGradesState(prev => ({
                                        ...prev,
                                        [stud.id]: { ...prev[stud.id], secondSessionText: e.target.value }
                                      }))}
                                      className="w-16 text-center text-xs border border-univ-red rounded p-1 bg-red-50 text-univ-red font-mono disabled:opacity-55"
                                    />
                                    <span className="text-[9px] text-univ-red font-bold uppercase">Moyenne &lt; 10</span>
                                  </>
                                ) : (
                                  <span className="text-emerald-600 font-semibold">Validé d'office</span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* Action buttons if not locked entirely */}
              {!grades.some(g => g.courseId === selectedCourseForGrades && g.isSubmitted) && (
                <div className="flex flex-col sm:flex-row gap-2 justify-end">
                  <button
                    onClick={handleSaveGradesAction}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-univ-dark text-xs font-bold rounded-lg transition"
                  >
                    Mettre en Brouillon
                  </button>

                  <button
                    onClick={handleLockGradesAction}
                    className="px-4 py-2 bg-univ-blue hover:bg-emerald-600 hover:text-white text-white text-xs font-bold rounded-lg transition"
                  >
                    Soumettre et Verrouiller les Notes
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center p-8 bg-slate-50 rounded-xl text-slate-400 text-xs">
              Veuillez sélectionner l'un de vos cours actifs dans le menu déroulant ci-dessus.
            </div>
          )}
        </div>
      )}

      {/* Pointage d'heures */}
      {activeTab === 'pointage' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-semibold text-lg text-slate-850">Suivi & Émargement d'Heures de cours</h3>
            <p className="text-xs text-slate-500">
              Déclarez vos heures de cours dispensées après chaque session. Les heures enregistrées ici entrent en statut "En attente" et seront approuvées par la scolarité pour liquidation comptable.
            </p>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b font-bold text-slate-400 uppercase">
                    <th className="py-2">Date</th>
                    <th className="py-2">Matière / Cours</th>
                    <th className="py-2">Heures Déclarées</th>
                    <th className="py-2">Visa Scolarité</th>
                    <th className="py-2 text-right">Finances</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-650 font-medium">
                  {teacherLogs.map(log => {
                    const matchedC = courses.find(c => c.id === log.courseId);
                    return (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="py-2.5 font-mono text-slate-500">{log.date}</td>
                        <td className="py-2.5 font-bold text-slate-800">{matchedC ? matchedC.name : 'Inconnu'}</td>
                        <td className="py-2.5 font-mono font-bold text-slate-800">{log.hours} hrs</td>
                        <td className="py-2.5">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                            log.verifiedByScolarite ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {log.verifiedByScolarite ? 'Validé' : 'En examen'}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono font-bold">
                          {log.paidStatus === 'paid' ? (
                            <span className="text-emerald-600">Encaissement payé</span>
                          ) : (
                            <span className="text-slate-400">Non traité</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4 h-fit">
            <h3 className="font-display font-bold text-slate-800 text-base">S'émarger de mes heures</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center text-xs">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-805">
                <span className="text-lg font-black font-mono block">{validatedHours}h</span>
                <span className="text-[10px] text-slate-400 uppercase">Heures validées</span>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl text-amber-805">
                <span className="text-lg font-black font-mono block">{pendingHours}h</span>
                <span className="text-[10px] text-slate-400 uppercase">Hors visa</span>
              </div>
            </div>

            <form onSubmit={handlePointageSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Cours Dispensé *</label>
                <select
                  required
                  value={pointageCourseId}
                  onChange={e => setPointageCourseId(e.target.value)}
                  className="w-full text-xs border rounded p-2 bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {activeTeacherCourses.map(c => (
                    <option key={c.id} value={c.id}>[{c.code}] {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Durée du Cours (Heures) *</label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  required
                  value={pointageHours}
                  onChange={e => setPointageHours(e.target.value)}
                  className="w-full text-xs border rounded p-2 text-center font-mono font-bold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
              >
                Pointer mes Heures
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mon planning */}
      {activeTab === 'schedule' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-display font-semibold text-slate-800">Votre Calendrier Académique de Cours</h3>
          <p className="text-xs text-slate-500">Heures de cours et salles qui vous sont affectées trimestriellement par la présidence académique.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeTeacherSchedules.map(sch => {
              const matchedC = courses.find(c => c.id === sch.courseId);
              const targetCl = classes.find(cl => cl.id === sch.classLevelId);
              return (
                <div key={sch.id} className="border border-slate-100 p-4 bg-slate-50/60 rounded-xl relative hover:shadow transition">
                  <span className="absolute top-4 right-4 bg-blue-105 text-univ-blue font-bold px-2 py-0.5 rounded text-[10px] uppercase font-mono">
                    {sch.dayOfWeek}
                  </span>
                  <h4 className="font-bold text-univ-dark text-sm pr-16">{matchedC?.name}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-1">🕒 {sch.startTime} - {sch.endTime}</p>
                  <div className="mt-4 pt-3 border-t text-xs flex justify-between">
                    <span className="text-slate-400">Classe : <strong className="text-slate-800">{targetCl?.name}</strong></span>
                    <span className="font-bold font-mono text-slate-650">Room: {sch.room}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Partager Ressources */}
      {activeTab === 'upload_files' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-850">Supports de Cours et Exercices Partagés</h3>
            <p className="text-xs text-slate-500">Ces fichiers sont instantanément téléchargeables par l'ensemble des étudiants admis à votre classe de formation.</p>

            <div className="space-y-3">
              {courseFiles.filter(cf => cf.teacherId === teacherId).map(file => {
                const mappedCourse = courses.find(c => c.id === file.courseId);
                return (
                  <div key={file.id} className="p-3 bg-slate-50 border rounded-xl flex items-start justify-between">
                    <div className="space-y-1">
                      <span className="bg-univ-blue/10 text-univ-blue text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase">
                        {mappedCourse ? mappedCourse.name : 'Syllabus'}
                      </span>
                      <h4 className="font-bold text-slate-800 text-sm">{file.title}</h4>
                      <p className="text-xs text-slate-500">{file.description}</p>
                      <p className="text-[10px] text-slate-400 font-mono">Mis en ligne : {file.uploadDate} • Taille: {file.fileSize}</p>
                    </div>

                    <a
                      href="#"
                      onClick={e => { e.preventDefault(); alert("Fichier de cours chargé pour téléchargement."); }}
                      className="text-univ-blue hover:underline text-xs font-bold inline-flex items-center gap-1 bg-white p-1 rounded border shadow-xs"
                    >
                      <FileDown size={14} />
                      <span>{file.fileUrl}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadTextFile(file.fileUrl || `${file.title}.txt`, `${file.title}\n\n${file.description}\n\nSupport publie le ${file.uploadDate}.`)}
                      className="text-univ-blue hover:underline text-xs font-bold inline-flex items-center gap-1 bg-white p-1 rounded border shadow-xs"
                    >
                      Exporter
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-850 text-base">Partager un fichier de cours</h3>
            <form onSubmit={handleFileUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Matière visée *</label>
                <select
                  required
                  value={fileCourseId}
                  onChange={e => setFileCourseId(e.target.value)}
                  className="w-full text-xs border rounded p-2 bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {activeTeacherCourses.map(c => (
                    <option key={c.id} value={c.id}>[{c.code}] {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">Titre du cours / TD *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: TD02 - Arbres de Décisions"
                  value={fileTitle}
                  onChange={e => setFileTitle(e.target.value)}
                  className="w-full text-xs border rounded p-2"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">Description courte</label>
                <textarea
                  placeholder="Éléments de cours ou indications d'exercices à préparer pour l'étudiant."
                  value={fileDescription}
                  onChange={e => setFileDescription(e.target.value)}
                  className="w-full text-xs border rounded p-2 h-16"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">Nom de fichier simulé PDF *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: td2_structures.pdf"
                  value={simulatedFileName}
                  onChange={e => setSimulatedFileName(e.target.value)}
                  className="w-full text-xs border rounded p-2 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
              >
                Publier le Document
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
