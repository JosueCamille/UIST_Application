import { useState } from 'react';
import { Student, Course, ClassLevel, Grade, Schedule, Teacher, Payment } from '../types';
import { Award, Calendar, DollarSign, ShieldAlert, Heart, Mail } from 'lucide-react';
import { NotificationLog } from '../store';

interface RoleParentProps {
  parentId: string; // references associated student ID
  students: Student[];
  courses: Course[];
  classes: ClassLevel[];
  grades: Grade[];
  schedules: Schedule[];
  teachers: Teacher[];
  payments: Payment[];
  notifications: NotificationLog[];
}

export default function RoleParent({
  parentId,
  students,
  courses,
  classes,
  grades,
  schedules,
  teachers,
  payments,
  notifications
}: RoleParentProps) {
  const [activeTab, setActiveTab] = useState<'k_info' | 'k_grades' | 'k_schedule' | 'k_finance' | 'inbox'>('k_info');
  
  // Find associated kid
  const kid = students.find(s => s.id === parentId);

  if (!kid) {
    return (
      <div className="p-8 text-center bg-white border rounded-xl text-slate-400 text-sm">
        Aucun dossier d'étudiant trouvé associé à votre compte de tuteur.
      </div>
    );
  }

  const sClass = classes.find(cl => cl.id === kid.classLevelId);
  const kidCourses = courses.filter(c => c.classLevelId === kid.classLevelId);
  const kidSchedules = schedules.filter(sch => sch.classLevelId === kid.classLevelId);
  const kidPayments = payments.filter(p => p.studentId === kid.id);

  // Email notifications triggered specifically to this parent
  const parentEmails = notifications.filter(notif => notif.recipient.toLowerCase() === kid.parentEmail.toLowerCase());

  // Grade utilities
  const getCourseFinalGrade = (courseId: string) => {
    const sGrade = grades.find(g => g.studentId === kid.id && g.courseId === courseId);
    if (!sGrade) return null;
    const classAvg = sGrade.classGrades.length > 0 
      ? sGrade.classGrades.reduce((a, b) => a + b, 0) / sGrade.classGrades.length
      : 10;
    const examGrade = sGrade.examGrade !== null ? sGrade.examGrade : 10;
    let baseModuleAvg = classAvg * 0.4 + examGrade * 0.6;
    if (baseModuleAvg < 10 && sGrade.secondSessionGrade !== null) {
      baseModuleAvg = Math.max(baseModuleAvg, sGrade.secondSessionGrade);
    }
    return Number(baseModuleAvg.toFixed(2));
  };

  const calculateKidGPA = () => {
    if (kidCourses.length === 0) return 0;
    let weightedSum = 0;
    let coeffSum = 0;
    kidCourses.forEach(c => {
      const finalG = getCourseFinalGrade(c.id);
      if (finalG !== null) {
        weightedSum += finalG * c.coef;
        coeffSum += c.coef;
      }
    });
    return coeffSum > 0 ? Number((weightedSum / coeffSum).toFixed(2)) : 0;
  };

  return (
    <div className="space-y-6">
      {/* Parent Banner */}
      <div className="bg-gradient-to-r from-univ-dark to-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-univ-yellow text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Espace Parents & Tuteurs
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Bienvenue, parent de {kid.name}</h1>
          <p className="text-slate-300 text-xs mt-1">
            Suivi quotidien : contrôle des assiduités, relevés de devoirs, quittances de scolarité, messagerie de direction.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['k_info', 'k_grades', 'k_schedule', 'k_finance', 'inbox'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-univ-blue text-white shadow-sm' : 'bg-slate-800 hover:bg-slate-750 text-slate-300'
              }`}
            >
              {tab === 'k_info' && 'Profil de l\'Enfant'}
              {tab === 'k_grades' && 'Relevés de Notes'}
              {tab === 'k_schedule' && 'Emploi du Temps'}
              {tab === 'k_finance' && 'Scolarité Paid'}
              {tab === 'inbox' && `Boîte de Réception (${parentEmails.length})`}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Profil Info Tab */}
      {activeTab === 'k_info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-semibold text-lg text-slate-850 flex items-center gap-2">
              <Heart className="text-univ-red fill-univ-red" size={18} />
              <span>Dossier Scolaire de votre enfant</span>
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Nom & Prénom :</span>
                <strong className="text-slate-800">{kid.name}</strong>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Matricule Identifiant :</span>
                <span className="font-mono font-bold text-slate-700">{kid.matricule}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Division de formation :</span>
                <strong className="text-slate-700">{sClass ? sClass.name : 'N/A'}</strong>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Moyenne Générale Trimestrielle :</span>
                <strong className="font-mono text-univ-blue text-sm">{calculateKidGPA()} / 20</strong>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-400">Date d'Immatriculation :</span>
                <strong className="text-slate-700 font-mono">{kid.registrationDate}</strong>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-semibold text-lg text-slate-850">Informations du Tuteur-Garant</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Nom du Parent Référent :</span>
                <span className="font-semibold">{kid.parentName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-400">Adresse de notification Mail :</span>
                <span className="font-semibold font-mono">{kid.parentEmail}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-400">Téléphone de livraison SMS :</span>
                <span className="font-semibold font-mono">{kid.parentPhone}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. RELEVÉS DE NOTES */}
      {activeTab === 'k_grades' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-semibold text-lg text-slate-850">Relevés des Bulletins scolaires</h3>
          <p className="text-xs text-slate-505">Notes et examens du premier et second semestre de votre enfant.</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b font-semibold text-slate-400 uppercase">
                  <th className="py-2.5">Code</th>
                  <th className="py-2.5">Matière / Cours</th>
                  <th className="py-2.5">Coefficient</th>
                  <th className="py-2.5">Note Trimestrielle / Semestrielle</th>
                  <th className="py-2.5">Mention / Acquisition</th>
                </tr>
              </thead>
              <tbody className="divide-y text-slate-600">
                {kidCourses.map(course => {
                  const finalNote = getCourseFinalGrade(course.id);
                  let mention = 'Passable';
                  if (finalNote !== null) {
                    if (finalNote >= 16) mention = 'Très Bien';
                    else if (finalNote >= 14) mention = 'Bien';
                    else if (finalNote >= 12) mention = 'Assez Bien';
                    else if (finalNote < 10) mention = 'Rattrapage requis';
                  }

                  return (
                    <tr key={course.id} className="hover:bg-slate-50 font-medium">
                      <td className="py-3 font-mono font-bold text-slate-400">{course.code}</td>
                      <td className="py-3 font-bold text-slate-800">{course.name}</td>
                      <td className="py-3 font-mono">{course.coef}</td>
                      <td className="py-3 font-mono">
                        {finalNote !== null ? (
                          <strong className="text-univ-blue text-sm">{finalNote.toFixed(2)} / 20</strong>
                        ) : (
                          <span className="text-slate-400 italic">En attente de publication</span>
                        )}
                      </td>
                      <td className="py-3 font-semibold text-slate-500 italic">{finalNote !== null ? mention : '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. L'EMPLOI DU TEMPS */}
      {activeTab === 'k_schedule' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-display font-semibold text-slate-800">Emploi du Temps Hebdomadaire de l'Enfant</h3>
          <p className="text-xs text-slate-500">Pour le suivi et l'organisation des activités pédago-scolaires au quotidien.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {kidSchedules.map(sch => {
              const matchedC = courses.find(c => c.id === sch.courseId);
              const teacher = teachers.find(t => t.id === sch.teacherId);
              return (
                <div key={sch.id} className="border border-slate-105 p-4 bg-slate-50/50 rounded-xl relative hover:shadow transition-all">
                  <span className="absolute top-4 right-4 bg-blue-105 text-univ-blue font-bold px-2.0 py-0.5 rounded text-[10px] uppercase font-mono">
                    {sch.dayOfWeek}
                  </span>
                  <h4 className="font-bold text-univ-dark text-sm pr-16">{matchedC ? matchedC.name : 'Matière'}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-1">🕒 {sch.startTime} - {sch.endTime}</p>
                  <p className="text-[11px] text-slate-500 mt-2">Matière prise en charge par : <strong className="text-slate-800">{teacher ? teacher.name : '-'}</strong></p>
                  <div className="mt-2 text-xs flex justify-between font-bold">
                    <span className="text-[10px] text-slate-400 font-normal">Salle assignée:</span>
                    <span className="font-mono text-slate-700">{sch.room}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. SCOLARITE PAID */}
      {activeTab === 'k_finance' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-5">
          <h3 className="font-display font-bold text-lg text-slate-850">Suivi Financier & Quittances Scolaires</h3>
          <p className="text-xs text-slate-500">Suivi des virements d'inscription et des échelonnements de vos règlements.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 border rounded-xl">
              <span className="text-[10px] font-bold text-slate-405 uppercase block">Frais Annuels Globaux</span>
              <strong className="text-lg font-mono font-bold mt-1 text-slate-800">{kid.tuitionFee.toLocaleString()} FCFA</strong>
            </div>

            <div className="p-4 bg-slate-50 border rounded-xl">
              <span className="text-[10px] font-bold text-slate-405 uppercase block">Déjà versé au Comptoir</span>
              <strong className="text-lg font-mono font-bold mt-1 text-emerald-600">{kid.amountPaid.toLocaleString()} FCFA</strong>
            </div>

            <div className="p-4 bg-slate-50 border rounded-xl">
              <span className="text-[10px] font-bold text-slate-405 uppercase block">Solde en recouvrement</span>
              <strong className="text-lg font-mono font-bold mt-1 text-univ-red">{(kid.tuitionFee - kid.amountPaid).toLocaleString()} FCFA</strong>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold text-xs text-slate-650 mb-2">Quittances d'Encaissement Historiques</h4>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-bold uppercase">
                    <th className="py-2 pl-2">Facture Reçue</th>
                    <th className="py-2">Date d'opération</th>
                    <th className="py-2">Méthode d'envoi</th>
                    <th className="py-2 text-right">Crédit Réglé</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-600">
                  {kidPayments.map(p => (
                    <tr key={p.id}>
                      <td className="py-2.5 pl-2 font-mono font-bold text-univ-blue">{p.receiptNumber}</td>
                      <td className="py-2.5 font-mono">{p.date}</td>
                      <td className="py-2.5 font-semibold text-slate-500">{p.paymentMode}</td>
                      <td className="py-2.5 text-right font-mono font-bold text-emerald-600">+{p.amount.toLocaleString()} F</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* INFO MAILBOX */}
      {activeTab === 'inbox' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-850">Historique d'Alertes Administratifs</h3>
          <p className="text-xs text-slate-500">
            Conformément aux directives, l'UIST vous notifie par e-mail en temps réel lors de l'enregistrement de virements, sorties de moyennes, ou de relances scolaires.
          </p>

          <div className="space-y-3">
            {parentEmails.length === 0 ? (
              <div className="text-center p-8 bg-slate-50 rounded-xl text-slate-400 text-xs">
                Aucun e-mail ou alerte reçu pour le moment.
              </div>
            ) : (
              parentEmails.map(mail => (
                <div key={mail.id} className="p-4 bg-slate-50 hover:bg-blue-50/50 border rounded-xl space-y-1.5 transition-all">
                  <div className="flex justify-between items-center text-xs">
                    <span className="bg-univ-blue/10 text-univ-blue text-[9px] font-bold px-2 py-0.5 rounded-full font-mono uppercase">
                      ✉️ E-Mail Offre UIST
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{new Date(mail.date).toLocaleString()}</span>
                  </div>
                  <h4 className="font-semibold text-slate-800 text-sm">Notification de Paiement / Bulletins</h4>
                  <p className="text-xs text-slate-650 whitespace-pre-line leading-normal bg-white p-3 rounded border font-mono">
                    {mail.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
