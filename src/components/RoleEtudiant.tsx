import { useState } from 'react';
import { Student, Course, ClassLevel, Grade, Schedule, Teacher, CourseFile, Payment } from '../types';
import { Award, Calendar, BookOpen, FileDown, ShieldAlert, CheckCircle2, TrendingUp, DollarSign, Printer } from 'lucide-react';
import ReleveNotesTemplate from './ReleveNotesTemplate';
import { ReleveNotesData } from '../types';
import { printElementById } from '../utils/printDocument';
import { downloadTextFile } from '../utils/exportDocument';

interface RoleEtudiantProps {
  studentId: string;
  students: Student[];
  courses: Course[];
  classes: ClassLevel[];
  grades: Grade[];
  schedules: Schedule[];
  teachers: Teacher[];
  courseFiles: CourseFile[];
  payments: Payment[];
}

export default function RoleEtudiant({
  studentId,
  students,
  courses,
  classes,
  grades,
  schedules,
  teachers,
  courseFiles,
  payments
}: RoleEtudiantProps) {
  const [activeTab, setActiveTab] = useState<'grades' | 'schedule' | 'files' | 'finance'>('grades');
  const [showReleve, setShowReleve] = useState(false);
  const currentStudent = students.find(s => s.id === studentId);

  if (!currentStudent) {
    return (
      <div className="p-8 text-center bg-white border rounded-xl text-slate-400 text-sm">
        Étudiant introuvable ou compte non configuré par l'administration.
      </div>
    );
  }

  const sClass = classes.find(cl => cl.id === currentStudent.classLevelId);
  const studentCourses = courses.filter(c => c.classLevelId === currentStudent.classLevelId);
  const studentSchedules = schedules.filter(sch => sch.classLevelId === currentStudent.classLevelId);
  const sPayments = payments.filter(p => p.studentId === currentStudent.id);

  const getCourseSemesterNum = (course: Course) => {
    const lastChar = course.code.charAt(course.code.length - 1);
    const num = isNaN(Number(lastChar)) ? 1 : Number(lastChar);
    return num % 2 === 0 ? 2 : 1;
  };

  const computeCourseGrade = (courseId: string) => {
    const sGrade = grades.find(g => g.studentId === currentStudent.id && g.courseId === courseId);
    if (!sGrade) return { classAvg: 0, examGrade: null, final: null, isSecondSession: false };

    const classAvg = sGrade.classGrades.length > 0 
      ? sGrade.classGrades.reduce((a, b) => a + b, 0) / sGrade.classGrades.length
      : 10;
    const examGrade = sGrade.examGrade;
    if (examGrade === null) return { classAvg, examGrade, final: null, isSecondSession: false };

    let finalVal = classAvg * 0.4 + examGrade * 0.6;
    let isSecond = finalVal < 10;

    if (isSecond && sGrade.secondSessionGrade !== null) {
      finalVal = Math.max(finalVal, sGrade.secondSessionGrade);
    }

    return {
      classAvg,
      examGrade,
      final: Number(finalVal.toFixed(2)),
      isSecondSession: isSecond && sGrade.secondSessionGrade !== null
    };
  };

  // Mock data for Relevé de Notes template
  const mockReleveData: ReleveNotesData = {
    anneeUniversitaire: '2025-2026',
    niveau: sClass?.name || 'LICENCE 3',
    etudiant: {
      nomPrenoms: currentStudent.name,
      dateNaissance: '12/03/2004',
      sexe: 'M',
      matriculeMesrs: currentStudent.matricule,
      filiere: 'Développement d\'Application et Web Mobile',
    },
    semestres: [
      {
        nom: 'SEMESTRE 5',
        totalCredits: '30/30',
        moyenne: 13.34,
        ues: [
          { intitule: 'Recherche Opérationnelle', credit: 5, moyenne: 10.20, mention: 'PASSABLE', decision: 'ADMIS(E)', annee: '2025-2026' },
          { intitule: 'Développement Mobile', credit: 5, moyenne: 14.33, mention: 'BIEN', decision: 'ADMIS(E)', annee: '2025-2026' },
          { intitule: 'Intelligence Artificielle', credit: 5, moyenne: 14.60, mention: 'BIEN', decision: 'ADMIS(E)', annee: '2025-2026' },
        ]
      },
      {
        nom: 'SEMESTRE 6',
        totalCredits: '30/30',
        moyenne: 14.47,
        ues: [
          { intitule: 'Ressource Humaines et Marketing', credit: 3, moyenne: 10.00, mention: 'PASSABLE', decision: 'ADMIS(E)', annee: '2025-2026' },
          { intitule: 'Entreprenariat', credit: 2, moyenne: 14.00, mention: 'BIEN', decision: 'ADMIS(E)', annee: '2025-2026' },
          { intitule: 'Stage', credit: 20, moyenne: 16.00, mention: 'TRES-BIEN', decision: 'ADMIS(E)', annee: '2025-2026' },
        ]
      }
    ],
    bilan: {
      moyenneAnnuelle: 13.90,
      totalCreditsCumules: 60,
      rang: '2ème',
      decision: 'ADMIS(E)'
    }
  };

  return (
    <div className="space-y-6">
      {/* Student Banner */}
      <div className="bg-gradient-to-r from-univ-blue to-blue-900 text-white rounded-2xl p-6 shadow-sm border border-slate-200/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-univ-yellow text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Portail de l'Étudiant
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Bonjour, {currentStudent.name}</h1>
          <p className="text-blue-100 text-xs mt-1">
            Matricule : <span className="font-mono font-bold">{currentStudent.matricule}</span> • Classe : <span className="font-semibold">{sClass ? sClass.name : 'N/A'}</span>
          </p>
        </div>

        <div className="flex gap-2 text-xs flex-wrap">
          {['grades', 'schedule', 'files', 'finance'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-univ-blue shadow-sm' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {tab === 'grades' && 'Mes Bulletins & Notes'}
              {tab === 'schedule' && 'Mon Emploi du Temps'}
              {tab === 'files' && 'Supports Pédagogiques'}
              {tab === 'finance' && 'Mes Paiements'}
            </button>
          ))}
          <button
            onClick={() => setShowReleve(true)}
            className="px-3 py-1.5 font-semibold rounded-lg transition-all border border-blue-300 text-white hover:bg-white/10 flex items-center gap-1.5"
          >
            <Printer size={14} />
            Éditer Relevé
          </button>
        </div>
      </div>

      {showReleve && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto">
          <div className="relative bg-slate-100 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-4 bg-white border-b sticky top-0 z-10 w-full">
              <h3 className="font-bold text-slate-800">Aperçu du Relevé de Notes (Format Institutionnel)</h3>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => printElementById('student-releve-printable', 'Relevé de notes')} className="px-4 py-2 bg-univ-blue text-white text-xs font-bold rounded-lg">Imprimer PDF</button>
                <button onClick={() => setShowReleve(false)} className="px-4 py-2 bg-slate-200 text-slate-800 text-xs font-bold rounded-lg hover:bg-slate-300">Fermer</button>
              </div>
            </div>
            <div className="p-3 sm:p-8 overflow-auto flex-1 h-[80vh]">
              <div id="student-releve-printable">
                <ReleveNotesTemplate data={mockReleveData} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tuition flag alerts */}
      {!currentStudent.isFullyPaid && (
        <div className="p-4 bg-orange-50 text-orange-900 border-l-4 border-univ-yellow rounded-xl flex items-start gap-3 text-xs leading-normal">
          <ShieldAlert className="text-univ-yellow shrink-0 mt-0.5" size={18} />
          <div>
            <span className="font-bold">Avertissement de scolarité :</span>
            <p className="mt-1">
              Votre dossier financier présente un encours de <strong>{(currentStudent.tuitionFee - currentStudent.amountPaid).toLocaleString()} FCFA</strong>. Conformément aux directives édictées, les relevés et notes du <strong>Second Semestre restent inaccessibles</strong> jusqu'à régularisation du solde de caisse.
            </p>
          </div>
        </div>
      )}

      {/* 1. GRADES EVALS SHEET */}
      {activeTab === 'grades' && (
        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-semibold text-lg text-slate-850">Relevé d'Évaluations Trimestrielles</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Semester 1 - Accessible */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-univ-blue border-b pb-1">Notes du Premier Semestre</h4>
                <div className="space-y-2">
                  {studentCourses
                    .filter(c => getCourseSemesterNum(c) === 1)
                    .map(course => {
                      const computed = computeCourseGrade(course.id);
                      return (
                        <div key={course.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs">
                          <div>
                            <span className="text-[10px] text-slate-400 font-mono">{course.code}</span>
                            <h5 className="font-bold text-slate-800">{course.name}</h5>
                            <p className="text-slate-500 text-[10px]">Classe avg: {computed.classAvg.toFixed(1)}/20 • Conf examen: {computed.examGrade !== null ? computed.examGrade : 'En cours'}</p>
                          </div>
                          <span className="text-base font-black text-univ-blue font-mono whitespace-nowrap">
                            {computed.final !== null ? computed.final.toFixed(2) + ' / 20' : '-'}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Semester 2 - Conditional Block */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-univ-red border-b pb-1">Notes du Second Semestre</h4>
                {currentStudent.isFullyPaid ? (
                  <div className="space-y-2">
                    {studentCourses
                      .filter(c => getCourseSemesterNum(c) === 2)
                      .map(course => {
                        const computed = computeCourseGrade(course.id);
                        return (
                          <div key={course.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs">
                            <div>
                              <span className="text-[10px] text-slate-400 font-mono">{course.code}</span>
                              <h5 className="font-bold text-slate-800">{course.name}</h5>
                              <p className="text-slate-500 text-[10px]">Classe avg: {computed.classAvg.toFixed(1)}/20 • Conf examen: {computed.examGrade !== null ? computed.examGrade : 'En cours'}</p>
                            </div>
                            <span className="text-base font-black text-univ-blue font-mono whitespace-nowrap">
                              {computed.final !== null ? computed.final.toFixed(2) + ' / 20' : '-'}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className="border border-red-100 p-6 rounded-xl bg-red-55/35 text-center space-y-2 text-xs">
                    <ShieldAlert className="text-univ-red mx-auto" size={32} />
                    <p className="font-bold text-slate-800">🔒 Notes du Second Semestre non Débloquées</p>
                    <p className="text-slate-550 leading-relaxed">
                      Scolarité non soldée. Veuillez régler l'encours financier de votre scolarité auprès du service de comptabilité pour visualiser vos résultats semestriels de délibérations.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. TIMETABLE */}
      {activeTab === 'schedule' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-display font-semibold text-slate-800">Emploi du Temps Semestriel de votre Division</h3>
          <p className="text-xs text-slate-500">Horaires hebdomadaires des enseignements en amphi et travaux pratiques.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {studentSchedules.map(sch => {
              const matchedC = courses.find(c => c.id === sch.courseId);
              const teacher = teachers.find(t => t.id === sch.teacherId);
              return (
                <div key={sch.id} className="border border-slate-105 p-4 bg-slate-50/50 rounded-xl relative hover:shadow transition-all">
                  <span className="absolute top-4 right-4 bg-blue-105 text-univ-blue font-bold px-2.0 py-0.5 rounded text-[10px] uppercase font-mono">
                    {sch.dayOfWeek}
                  </span>
                  <h4 className="font-bold text-univ-dark text-sm pr-16">{matchedC ? matchedC.name : 'Matière'}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-1">🕒 {sch.startTime} - {sch.endTime}</p>
                  <p className="text-[11px] text-slate-500 mt-2 font-medium">👨‍🏫 Prof : {teacher ? teacher.name : 'Attribution en cours'}</p>
                  <div className="mt-2.5 pt-2 border-t text-xs flex justify-between">
                    <span className="text-slate-400">Salle : <strong className="text-slate-700">{sch.room}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUPPORT FILES */}
      {activeTab === 'files' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-850">Supports d'Enseignement et E-learning</h3>
          <p className="text-xs text-slate-500">Visualisez et exportez les fichiers PDF, polycopiés et TD mis en ligne par l'équipe pédagogique.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courseFiles
              .filter(cf => {
                const targetC = courses.find(cr => cr.id === cf.courseId);
                return targetC?.classLevelId === currentStudent.classLevelId;
              })
              .map(file => {
                const matchedCourse = courses.find(c => c.id === file.courseId);
                const teacherObj = teachers.find(t => t.id === file.teacherId);
                return (
                  <div key={file.id} className="p-4 bg-slate-50 border rounded-xl flex flex-col justify-between hover:shadow transition">
                    <div className="space-y-1.5">
                      <span className="bg-univ-blue/10 text-univ-blue text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase">
                        {matchedCourse ? matchedCourse.name : 'Syllabus'}
                      </span>
                      <h4 className="font-bold text-slate-850 text-sm leading-tight">{file.title}</h4>
                      <p className="text-xs text-slate-500">{file.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t flex justify-between items-center">
                      <span className="text-[10px] text-slate-400 font-medium">Auteur: {teacherObj?.name}</span>
                      
                      <button
                        onClick={() => alert(`Téléchargement lancé de l'archive: ${file.fileUrl}`)}
                        className="px-2.5 py-1 bg-white hover:bg-univ-blue hover:text-white border rounded text-[11px] font-bold transition flex items-center gap-1 shadow-2xs"
                      >
                        <FileDown size={14} />
                        <span>Télécharger ({file.fileSize})</span>
                      </button>
                      <button
                        onClick={() => downloadTextFile(file.fileUrl || `${file.title}.txt`, `${file.title}\n\n${file.description}\n\nSupport de cours publie le ${file.uploadDate}.`)}
                        className="px-2.5 py-1 bg-white hover:bg-univ-blue hover:text-white border rounded text-[11px] font-bold transition flex items-center gap-1 shadow-2xs"
                      >
                        Exporter
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* FINANCE CAUTION */}
      {activeTab === 'finance' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-5">
          <h3 className="font-display font-bold text-lg text-slate-850">Etat de vos Règlement d'Études</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Bilan Budgétaire Scolarité</p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Caution Annuelle Due :</span>
                  <span className="font-bold font-mono">{currentStudent.tuitionFee.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-xs border-b pb-2">
                  <span className="text-slate-500">Montant Déjà Encaissé :</span>
                  <span className="font-bold font-mono text-emerald-600">{currentStudent.amountPaid.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-1">
                  <span>Solde Restant Dû :</span>
                  <span className="font-mono text-univ-red">{(currentStudent.tuitionFee - currentStudent.amountPaid).toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Progression d'amortissement</span>
                <div className="w-full bg-slate-200 h-2.5 rounded-full mt-3 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all"
                    style={{ width: `${Math.min(100, (currentStudent.amountPaid / (currentStudent.tuitionFee || 1)) * 100)}%` }}
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-xs">
                <span className="font-bold font-mono text-slate-800">
                  {Math.round((currentStudent.amountPaid / (currentStudent.tuitionFee || 1)) * 100)}%
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  currentStudent.isFullyPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-850'
                }`}>
                  {currentStudent.isFullyPaid ? 'COMPTE APURÉ SOLDE' : 'ENCOURS DE COUVREMENT'}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold text-xs text-slate-650 mb-2">Historique de vos Reçus d'Encaissement de l'Université</h4>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b font-medium text-slate-400">
                    <th className="py-2 pb-2">Reçu N°</th>
                    <th className="py-2">Date d'opération</th>
                    <th className="py-2">Mode de paiement</th>
                    <th className="py-2 text-right">Crédit</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-600">
                  {sPayments.map(p => (
                    <tr key={p.id}>
                      <td className="py-2.5 font-mono font-bold text-univ-blue">{p.receiptNumber}</td>
                      <td className="py-2.5 font-mono">{p.date}</td>
                      <td className="py-2.5">
                        <span className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded text-[10px]">
                          {p.paymentMode}
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-mono font-bold">+{p.amount.toLocaleString()} FCFA</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export {};
