import { useState, useEffect } from 'react';
import { useUniversityStore } from './store';
import RoleDG from './components/RoleDG';
import RoleDA from './components/RoleDA';
import RoleScolarite from './components/RoleScolarite';
import RoleComptabilite from './components/RoleComptabilite';
import RoleEnseignant from './components/RoleEnseignant';
import RoleEtudiant from './components/RoleEtudiant';
import RoleParent from './components/RoleParent';
import RoleSuperAdmin from './components/RoleSuperAdmin';
import LoginPage from './components/LoginPage';

import { 
  Shield, 
  User, 
  GraduationCap, 
  ClipboardCheck, 
  BadgeCent, 
  SquarePen, 
  UsersRound, 
  HeartHandshake, 
  Clock, 
  Mail, 
  Activity,
  Menu,
  X,
  RotateCcw
} from 'lucide-react';

export default function App() {
  const store = useUniversityStore();
  
  // Active simulated user role session
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentRole, setCurrentRole] = useState<'super_admin' | 'dg' | 'da' | 'scolarite' | 'comptabilite' | 'enseignant' | 'etudiant' | 'parent'>('super_admin');
  
  // Selected sub-entities mapped to roles
  const [activeDAId, setActiveDAId] = useState('da1'); // Abidjan
  const [activeTeacherId, setActiveTeacherId] = useState('t1'); 
  const [activeStudentId, setActiveStudentId] = useState('s1'); 
  const [activeParentKidId, setActiveParentKidId] = useState('s2'); 

  const [isMailboxOpen, setIsMailboxOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time for Abidjan-friendly hours
  const formattedTime = time.toLocaleTimeString('fr-FR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });

  const handleLogin = (role: any, specificId?: string) => {
    setCurrentRole(role);
    if (role === 'da' && specificId) setActiveDAId(specificId);
    if (role === 'enseignant' && specificId) setActiveTeacherId(specificId);
    if (role === 'etudiant' && specificId) setActiveStudentId(specificId);
    if (role === 'parent' && specificId) setActiveParentKidId(specificId);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-univ-dark flex flex-col font-sans selection:bg-univ-blue selection:text-white">
      {/* MAIN HEADER */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-12 w-20 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center p-1">
              <img src="/logo/logo-UIST.png" alt="Logo UIST" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Université Internationale des Sciences et Technologie</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
            {/* Live digital clock */}
            <div className="flex items-center gap-1.5 bg-slate-100 text-slate-650 px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold shadow-3xs">
              <Clock size={14} className="text-univ-blue" />
              <span>{formattedTime} UTC</span>
            </div>

            {/* Email sandbox notifications trigger */}
            <button
              onClick={() => setIsMailboxOpen(true)}
              className="px-3 py-1.5 bg-blue-50 hover:bg-univ-blue text-univ-blue hover:text-white border border-blue-200 text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-3xs relative"
            >
              <Mail size={14} />
              <span>Boîte Mail ({store.notifications.length})</span>
              {store.notifications.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-univ-red text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow">
                  {store.notifications.length}
                </span>
              )}
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-1.5 bg-univ-dark hover:bg-slate-800 text-white border border-slate-700 text-xs font-bold rounded-lg transition shadow-3xs"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* 3. CORE ACTION VIEW AREA */}
      <main className="grow max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* Active Role view routing */}
        {currentRole === 'super_admin' && (
          <RoleSuperAdmin
            users={store.users}
            addUser={store.addUser}
            deleteUser={store.deleteUser}
            resetDatabase={store.resetDatabase}
          />
        )}

        {currentRole === 'dg' && (
          <RoleDG
            campuses={store.campuses}
            directors={store.directors}
            maquettes={store.maquettes}
            teachers={store.teachers}
            students={store.students}
            presenceLogs={store.presenceLogs}
            courses={store.courses}
            classes={store.classes}
            filieres={store.filieres}
            years={store.years}
            createCampus={store.createCampus}
            createDirector={store.createDirector}
            assignDirectorToCampus={store.assignDirectorToCampus}
            validateMaquette={store.validateMaquette}
            createAcademicYear={store.createAcademicYear}
            setActiveAcademicYear={store.setActiveAcademicYear}
          />
        )}

        {currentRole === 'da' && (
          <RoleDA
            daId={activeDAId}
            campuses={store.campuses}
            directors={store.directors}
            maquettes={store.maquettes}
            students={store.students}
            teachers={store.teachers}
            courses={store.courses}
            classes={store.classes}
            schedules={store.schedules}
            grades={store.grades}
            payments={store.payments}
            createMaquette={store.createMaquette}
            createSchedule={store.createSchedule}
            assignTeacherToCourse={store.assignTeacherToCourse}
          />
        )}

        {currentRole === 'scolarite' && (
          <RoleScolarite
            students={store.students}
            teachers={store.teachers}
            courses={store.courses}
            classes={store.classes}
            filieres={store.filieres}
            presenceLogs={store.presenceLogs}
            grades={store.grades}
            saveStudent={store.saveStudent}
            verifyPresenceLogByScolarite={store.verifyPresenceLogByScolarite}
            createClassLevel={store.createClassLevel}
            createFiliere={store.createFiliere}
            notifyParentsForPublishedGrades={store.notifyParentsForPublishedGrades}
          />
        )}

        {currentRole === 'comptabilite' && (
          <RoleComptabilite
            students={store.students}
            payments={store.payments}
            teachers={store.teachers}
            presenceLogs={store.presenceLogs}
            expenses={store.expenses}
            classes={store.classes}
            filieres={store.filieres}
            recordPayment={store.recordPayment}
            addExpense={store.addExpense}
            payTeacher={store.payTeacher}
            promoteStudent={store.promoteStudent}
            notifyTuitionReminder={store.notifyTuitionReminder}
          />
        )}

        {currentRole === 'enseignant' && (
          <RoleEnseignant
            teacherId={activeTeacherId}
            teachers={store.teachers}
            courses={store.courses}
            students={store.students}
            grades={store.grades}
            presenceLogs={store.presenceLogs}
            schedules={store.schedules}
            classes={store.classes}
            courseFiles={store.courseFiles}
            saveGrades={store.saveGrades}
            submitGradesFinal={store.submitGradesFinal}
            handleTeacherPointage={store.handleTeacherPointage}
            uploadCourseFile={store.uploadCourseFile}
          />
        )}

        {currentRole === 'etudiant' && (
          <RoleEtudiant
            studentId={activeStudentId}
            students={store.students}
            courses={store.courses}
            classes={store.classes}
            grades={store.grades}
            schedules={store.schedules}
            teachers={store.teachers}
            courseFiles={store.courseFiles}
            payments={store.payments}
          />
        )}

        {currentRole === 'parent' && (
          <RoleParent
            parentId={activeParentKidId}
            students={store.students}
            courses={store.courses}
            classes={store.classes}
            grades={store.grades}
            schedules={store.schedules}
            teachers={store.teachers}
            payments={store.payments}
            notifications={store.notifications}
          />
        )}

      </main>

      {/* 4. NOTIFICATIONS OUTBOX DRAWER PANEL SIMULATOR */}
      {isMailboxOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-3xs z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 animate-slide-in">
            <div className="flex justify-between items-center pb-4 border-b">
              <div className="flex items-center gap-2">
                <Mail className="text-univ-blue" size={20} />
                <h3 className="font-display font-bold text-lg text-slate-800">Serveur d'Envoi E-Mail</h3>
              </div>
              <button
                onClick={() => setIsMailboxOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-xs text-slate-500 py-3 leading-relaxed">
              Pour respecter la consigne de non-utilisation des SMS après versement au profit des courriels, ce simulateur intercepte et documente l'ensemble des courriers dispatches aux parents d'élèves en temps réel.
            </p>

            <div className="grow overflow-y-auto space-y-3 pt-2">
              {store.notifications.length === 0 ? (
                <div className="text-center py-12 text-slate-400 italic text-xs">
                  Aucun courriel n'a encore été mis en file d'attente. Effectuez ou validez un paiement dans le menu Comptabilité pour de nouveaux envois.
                </div>
              ) : (
                store.notifications.map(notif => (
                  <div key={notif.id} className="p-4 bg-slate-50 border rounded-xl space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="bg-emerald-100 text-emerald-800 font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                        ✓ Envoyé avec succès
                      </span>
                      <span className="font-mono text-slate-450">{new Date(notif.date).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xs"><span className="text-slate-450">À :</span> <strong className="font-mono">{notif.recipient}</strong></p>
                    <div className="p-2.5 bg-white rounded border text-[11px] font-mono text-slate-650 leading-relaxed whitespace-pre-wrap">
                      {notif.message}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t mt-4 text-center">
              <button
                onClick={() => setIsMailboxOpen(false)}
                className="w-full py-2.5 bg-univ-dark text-white hover:bg-univ-blue font-bold text-xs rounded-xl transition"
              >
                Fermer l'historique d'envoi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-4 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} UIST APP • Tous droits d'administration réservés.</p>
      </footer>
    </div>
  );
}
