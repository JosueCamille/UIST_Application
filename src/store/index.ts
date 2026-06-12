import { useState, useEffect } from 'react';
import {
  Campus,
  AcademicDirector,
  AcademicYear,
  Filiere,
  ClassLevel,
  Teacher,
  Course,
  Maquette,
  Student,
  Schedule,
  Grade,
  PresenceLog,
  Payment,
  Expense,
  CourseFile,
  SystemUser
} from '../types';

import {
  INITIAL_CAMPUSES,
  INITIAL_DIRECTORS,
  INITIAL_YEARS,
  INITIAL_FILIERES,
  INITIAL_CLASSES,
  INITIAL_TEACHERS,
  INITIAL_COURSES,
  INITIAL_MAQUETTES,
  INITIAL_STUDENTS,
  INITIAL_SCHEDULES,
  INITIAL_GRADES,
  INITIAL_PRESENCE,
  INITIAL_PAYMENTS,
  INITIAL_EXPENSES,
  INITIAL_COURSE_FILES,
  INITIAL_USERS
} from './initialState';

export interface NotificationLog {
  id: string;
  type: 'sms' | 'email';
  recipient: string;
  message: string;
  date: string;
}

// Helper to load or initialize localStorage
function getLocalItem<T>(key: string, initial: T): T {
  if (typeof window === 'undefined') return initial;
  const stored = localStorage.getItem(`uist_${key}`);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return initial;
    }
  }
  return initial;
}

function setLocalItem<T>(key: string, data: T) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(`uist_${key}`, JSON.stringify(data));
  }
}

async function setRemoteState(state: Record<string, unknown>) {
  try {
    await fetch('/api/app-state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
  } catch {
    // Keep the app usable in demo/offline mode when the local API is not running.
  }
}

function applyApiData<T>(data: T[] | undefined, setData: (data: T[]) => void) {
  if (Array.isArray(data)) {
    setData(data);
  }
}

export function useUniversityStore() {
  const [campuses, setCampuses] = useState<Campus[]>(() => getLocalItem('campuses', INITIAL_CAMPUSES));
  const [directors, setDirectors] = useState<AcademicDirector[]>(() => getLocalItem('directors', INITIAL_DIRECTORS));
  const [years, setYears] = useState<AcademicYear[]>(() => getLocalItem('years', INITIAL_YEARS));
  const [filieres, setFilieres] = useState<Filiere[]>(() => getLocalItem('filieres', INITIAL_FILIERES));
  const [classes, setClasses] = useState<ClassLevel[]>(() => getLocalItem('classes', INITIAL_CLASSES));
  const [teachers, setTeachers] = useState<Teacher[]>(() => getLocalItem('teachers', INITIAL_TEACHERS));
  const [courses, setCourses] = useState<Course[]>(() => getLocalItem('courses', INITIAL_COURSES));
  const [maquettes, setMaquettes] = useState<Maquette[]>(() => getLocalItem('maquettes', INITIAL_MAQUETTES));
  const [students, setStudents] = useState<Student[]>(() => getLocalItem('students', INITIAL_STUDENTS));
  const [schedules, setSchedules] = useState<Schedule[]>(() => getLocalItem('schedules', INITIAL_SCHEDULES));
  const [grades, setGrades] = useState<Grade[]>(() => getLocalItem('grades', INITIAL_GRADES));
  const [presenceLogs, setPresenceLogs] = useState<PresenceLog[]>(() => getLocalItem('presenceLogs', INITIAL_PRESENCE));
  const [payments, setPayments] = useState<Payment[]>(() => getLocalItem('payments', INITIAL_PAYMENTS));
  const [expenses, setExpenses] = useState<Expense[]>(() => getLocalItem('expenses', INITIAL_EXPENSES));
  const [courseFiles, setCourseFiles] = useState<CourseFile[]>(() => getLocalItem('courseFiles', INITIAL_COURSE_FILES));
  const [users, setUsers] = useState<SystemUser[]>(() => getLocalItem('users', INITIAL_USERS));
  const [notifications, setNotifications] = useState<NotificationLog[]>(() => getLocalItem('notifications', []));
  const [isReadyToSync, setIsReadyToSync] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadDatabaseState() {
      try {
        const response = await fetch('/api/bootstrap');
        if (!response.ok) return;

        const data = await response.json();
        if (cancelled) return;

        applyApiData<Campus>(data.campuses, setCampuses);
        applyApiData<AcademicDirector>(data.directors, setDirectors);
        applyApiData<AcademicYear>(data.years, setYears);
        applyApiData<Filiere>(data.filieres, setFilieres);
        applyApiData<ClassLevel>(data.classes, setClasses);
        applyApiData<Teacher>(data.teachers, setTeachers);
        applyApiData<Course>(data.courses, setCourses);
        applyApiData<Maquette>(data.maquettes, setMaquettes);
        applyApiData<Student>(data.students, setStudents);
        applyApiData<Schedule>(data.schedules, setSchedules);
        applyApiData<Grade>(data.grades, setGrades);
        applyApiData<PresenceLog>(data.presenceLogs, setPresenceLogs);
        applyApiData<Payment>(data.payments, setPayments);
        applyApiData<Expense>(data.expenses, setExpenses);
        applyApiData<CourseFile>(data.courseFiles, setCourseFiles);
        applyApiData<SystemUser>(data.users, setUsers);
      } catch {
        // Keep local demo data when Wamp/MySQL or the API is not running.
      } finally {
        if (!cancelled) setIsReadyToSync(true);
      }
    }

    loadDatabaseState();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync state to localStorage on any change
  useEffect(() => { setLocalItem('campuses', campuses); }, [campuses]);
  useEffect(() => { setLocalItem('directors', directors); }, [directors]);
  useEffect(() => { setLocalItem('years', years); }, [years]);
  useEffect(() => { setLocalItem('filieres', filieres); }, [filieres]);
  useEffect(() => { setLocalItem('classes', classes); }, [classes]);
  useEffect(() => { setLocalItem('teachers', teachers); }, [teachers]);
  useEffect(() => { setLocalItem('courses', courses); }, [courses]);
  useEffect(() => { setLocalItem('maquettes', maquettes); }, [maquettes]);
  useEffect(() => { setLocalItem('students', students); }, [students]);
  useEffect(() => { setLocalItem('schedules', schedules); }, [schedules]);
  useEffect(() => { setLocalItem('grades', grades); }, [grades]);
  useEffect(() => { setLocalItem('presenceLogs', presenceLogs); }, [presenceLogs]);
  useEffect(() => { setLocalItem('payments', payments); }, [payments]);
  useEffect(() => { setLocalItem('expenses', expenses); }, [expenses]);
  useEffect(() => { setLocalItem('courseFiles', courseFiles); }, [courseFiles]);
  useEffect(() => { setLocalItem('users', users); }, [users]);
  useEffect(() => { setLocalItem('notifications', notifications); }, [notifications]);

  useEffect(() => {
    if (!isReadyToSync) return;

    const timeout = window.setTimeout(() => {
      setRemoteState({
        campuses,
        directors,
        years,
        filieres,
        classes,
        teachers,
        courses,
        maquettes,
        students,
        schedules,
        grades,
        presenceLogs,
        payments,
        expenses,
        courseFiles,
        users,
        notifications
      });
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [
    isReadyToSync,
    campuses,
    directors,
    years,
    filieres,
    classes,
    teachers,
    courses,
    maquettes,
    students,
    schedules,
    grades,
    presenceLogs,
    payments,
    expenses,
    courseFiles,
    users,
    notifications
  ]);

  // Log notification helper
  const addNotification = (type: 'sms' | 'email', recipient: string, message: string) => {
    const newLog: NotificationLog = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      recipient,
      message,
      date: new Date().toISOString()
    };
    setNotifications(prev => [newLog, ...prev]);
  };

  const resetDatabase = () => {
    setCampuses(INITIAL_CAMPUSES);
    setDirectors(INITIAL_DIRECTORS);
    setYears(INITIAL_YEARS);
    setFilieres(INITIAL_FILIERES);
    setClasses(INITIAL_CLASSES);
    setTeachers(INITIAL_TEACHERS);
    setCourses(INITIAL_COURSES);
    setMaquettes(INITIAL_MAQUETTES);
    setStudents(INITIAL_STUDENTS);
    setSchedules(INITIAL_SCHEDULES);
    setGrades(INITIAL_GRADES);
    setPresenceLogs(INITIAL_PRESENCE);
    setPayments(INITIAL_PAYMENTS);
    setExpenses(INITIAL_EXPENSES);
    setCourseFiles(INITIAL_COURSE_FILES);
    setUsers(INITIAL_USERS);
    setNotifications([]);
  };

  const createAcademicYear = (name: string, makeActive = false) => {
    if (years.some(year => year.name.toLowerCase() === name.toLowerCase())) {
      return { success: false, message: 'Cette année académique existe déjà.' };
    }

    const newYear: AcademicYear = {
      id: 'y_' + Date.now(),
      name,
      status: makeActive ? 'active' : 'completed'
    };

    setYears(prev => [
      ...(makeActive ? prev.map(year => ({ ...year, status: 'completed' as const })) : prev),
      newYear
    ]);

    return { success: true, year: newYear };
  };

  const setActiveAcademicYear = (yearId: string) => {
    setYears(prev => prev.map(year => ({
      ...year,
      status: year.id === yearId ? 'active' : 'completed'
    })));
  };

  const notifyTuitionReminder = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, message: 'Étudiant introuvable.' };

    const rest = Math.max(0, student.tuitionFee - student.amountPaid);
    if (rest <= 0) return { success: false, message: 'Ce compte est déjà soldé.' };

    const message = `Bonjour ${student.parentName},\nVotre enfant ${student.name} présente un reste à payer de ${rest.toLocaleString()} FCFA sur les frais de scolarité.\nMerci de vous rapprocher du service Comptabilité pour régularisation.\n\nUIST APP`;
    addNotification('email', student.parentEmail, message);
    return { success: true };
  };

  const notifyParentsForPublishedGrades = (classLevelId: string) => {
    const classStudents = students.filter(student => student.classLevelId === classLevelId && student.parentNotify);
    classStudents.forEach(student => {
      const message = `Bonjour ${student.parentName},\nLes moyennes de ${student.name} sont disponibles dans votre espace parent. Les bulletins publiés restent consultables selon la situation financière du dossier.\n\nUIST APP`;
      addNotification('email', student.parentEmail, message);
    });

    return { success: true, count: classStudents.length };
  };

  // --- DG MUTATORS ---
  const validateMaquette = (maquetteId: string) => {
    setMaquettes(prev => prev.map(m => {
      if (m.id === maquetteId) {
        return { ...m, status: 'validated', validatedAt: new Date().toISOString() };
      }
      return m;
    }));
  };

  const createCampus = (name: string, location: string, directorId?: string) => {
    const campusCheck = campuses.some(c => c.name.toLowerCase() === name.toLowerCase());
    if (campusCheck) return { success: false, message: 'Campus avec ce nom déjà existant.' };

    const newCampus: Campus = {
      id: 'c_' + Date.now(),
      name,
      location,
      directorId
    };
    setCampuses(prev => [...prev, newCampus]);

    // If director is provided, update client-side mapping
    if (directorId) {
      setDirectors(prev => prev.map(d => d.id === directorId ? { ...d, campusId: newCampus.id } : d));
    }
    return { success: true, campus: newCampus };
  };

  const createDirector = (name: string, email: string, phone: string, campusId?: string) => {
    const newId = 'da_' + Date.now();
    const newDirector: AcademicDirector = {
      id: newId,
      name,
      email,
      phone,
      campusId
    };
    setDirectors(prev => [...prev, newDirector]);

    if (campusId) {
      setCampuses(prev => prev.map(c => c.id === campusId ? { ...c, directorId: newId } : c));
    }

    // Auto-create a user account so we can switch to them
    const newUser: SystemUser = {
      id: 'u_' + Date.now(),
      name: `${name} (DA)`,
      email,
      role: 'da',
      associatedId: newId
    };
    setUsers(prev => [...prev, newUser]);

    return { success: true, director: newDirector };
  };

  const assignDirectorToCampus = (directorId: string, campusId: string) => {
    setCampuses(prev => prev.map(c => {
      // Clear director from other campus pointing to this one
      if (c.directorId === directorId) {
        return { ...c, directorId: undefined };
      }
      if (c.id === campusId) {
        return { ...c, directorId: directorId };
      }
      return c;
    }));

    setDirectors(prev => prev.map(d => {
      if (d.id === directorId) {
        return { ...d, campusId: campusId };
      }
      if (d.campusId === campusId) {
        return { ...d, campusId: undefined };
      }
      return d;
    }));
  };

  // --- DA MUTATORS ---
  const createMaquette = (classLevelId: string, academicYearId: string, coursesList: { courseId: string; coef: number }[], authorDAId: string) => {
    const newMaquette: Maquette = {
      id: 'maq_' + Date.now(),
      academicYearId,
      classLevelId,
      courses: coursesList,
      status: 'draft',
      redigeParId: authorDAId
    };
    setMaquettes(prev => [...prev, newMaquette]);
    return newMaquette;
  };

  const createSchedule = (scheduleData: Omit<Schedule, 'id'>) => {
    const newSchedule: Schedule = {
      ...scheduleData,
      id: 'sch_' + Date.now()
    };
    setSchedules(prev => [...prev, newSchedule]);
    return newSchedule;
  };

  const assignTeacherToCourse = (scheduleId: string, teacherId: string) => {
    setSchedules(prev => prev.map(sch => {
      if (sch.id === scheduleId) {
        return { ...sch, teacherId };
      }
      return sch;
    }));
  };

  // --- SCOLARITE MUTATORS ---
  const saveStudent = (studentData: Omit<Student, 'matricule'>) => {
    const isNew = !studentData.id;
    if (isNew) {
      const yearPrefix = new Date().getFullYear();
      const seq = String(students.length + 1).padStart(4, '0');
      const matricule = `USR-${yearPrefix}-${seq}`;
      const newStudent: Student = {
        ...studentData,
        id: 's_' + Date.now(),
        matricule,
        isFullyPaid: studentData.amountPaid >= studentData.tuitionFee
      };
      setStudents(prev => [...prev, newStudent]);

      // Initialize empty grades for all courses in their class level
      const classCourses = courses.filter(c => c.classLevelId === studentData.classLevelId);
      const newGrades = classCourses.map(course => ({
        id: `g_${newStudent.id}_${course.id}`,
        studentId: newStudent.id,
        courseId: course.id,
        classGrades: [],
        examGrade: null,
        secondSessionGrade: null,
        isSubmitted: false
      }));
      setGrades(prev => [...prev, ...newGrades]);

      // Auto-create User credentials if missing
      const newUser: SystemUser = {
        id: 'u_' + Date.now(),
        name: `${newStudent.name} (Étudiant)`,
        email: newStudent.email,
        role: 'etudiant',
        associatedId: newStudent.id
      };
      const newParentUser: SystemUser = {
        id: 'up_' + Date.now(),
        name: `${newStudent.parentName} (Parent)`,
        email: newStudent.parentEmail,
        role: 'parent',
        associatedId: newStudent.id
      };
      setUsers(prev => [...prev, newUser, newParentUser]);

      return newStudent;
    } else {
      setStudents(prev => prev.map(s => {
        if (s.id === studentData.id) {
          const isFullyPaid = studentData.amountPaid >= studentData.tuitionFee;
          return { ...s, ...studentData, isFullyPaid } as Student;
        }
        return s;
      }));
      return studentData as Student;
    }
  };

  const trackTeacherPresence = (log: Omit<PresenceLog, 'id' | 'paidStatus' | 'verifiedByScolarite'>) => {
    const newLog: PresenceLog = {
      ...log,
      id: 'pr_' + Date.now(),
      verifiedByScolarite: false,
      paidStatus: 'unpaid'
    };
    setPresenceLogs(prev => [...prev, newLog]);
    return newLog;
  };

  const verifyPresenceLogByScolarite = (logId: string, verified: boolean) => {
    setPresenceLogs(prev => prev.map(l => {
      if (l.id === logId) {
        return { ...l, verifiedByScolarite: verified };
      }
      return l;
    }));
  };

  const createClassLevel = (name: string, filiereId: string, tuitionFee: number) => {
    const newClass: ClassLevel = {
      id: 'cl_' + Date.now(),
      name,
      filiereId,
      tuitionFee
    };
    setClasses(prev => [...prev, newClass]);
    return newClass;
  };

  const createFiliere = (name: string, description: string) => {
    const newFiliere: Filiere = {
      id: 'fi_' + Date.now(),
      name,
      description
    };
    setFilieres(prev => [...prev, newFiliere]);
    return newFiliere;
  };

  // --- COMPTABILITE MUTATORS ---
  const recordPayment = (studentId: string, amount: number, paymentMode: 'Wave' | 'EcoBank' | 'OraBank') => {
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, message: 'Étudiant introuvable' };

    const newPayment: Payment = {
      id: 'pay_' + Date.now(),
      studentId,
      amount,
      paymentMode,
      date: new Date().toISOString().split('T')[0],
      receiptNumber: `REC-${new Date().getFullYear()}-${String(payments.length + 1).padStart(3, '0')}`,
      academicYearId: student.academicYearId
    };

    setPayments(prev => [...prev, newPayment]);

    // Update student paid amount
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const newTotal = s.amountPaid + amount;
        return {
          ...s,
          amountPaid: newTotal,
          isFullyPaid: newTotal >= s.tuitionFee
        };
      }
      return s;
    }));

    // SPEC: Notifier les parents par Mail et pas SMS après chaque versement.
    // Also send an e-mail simulation.
    const updatedStudent = { ...student, amountPaid: student.amountPaid + amount };
    const rest = Math.max(0, updatedStudent.tuitionFee - updatedStudent.amountPaid);
    const mailText = `Chers parents de ${student.name},\nNous confirmons la réception de votre versement de ${amount.toLocaleString()} FCFA par ${paymentMode}.\nReçu d'Encaissement: ${newPayment.receiptNumber}.\nMontant Total Réglé : ${updatedStudent.amountPaid.toLocaleString()} FCFA. Reste à recouvrer : ${rest.toLocaleString()} FCFA.\nMerci pour votre confiance.\n\nL'administration de l'UIST.`;
    
    // Log as email notification
    addNotification('email', student.parentEmail, mailText);

    return { success: true, payment: newPayment };
  };

  const addExpense = (category: string, amount: number, description: string) => {
    const newExpense: Expense = {
      id: 'exp_' + Date.now(),
      category,
      amount,
      description,
      date: new Date().toISOString().split('T')[0]
    };
    setExpenses(prev => [...prev, newExpense]);
    return newExpense;
  };

  const payTeacher = (teacherId: string, unpaidLogs: string[]) => {
    const teacher = teachers.find(t => t.id === teacherId);
    if (!teacher) return { success: false, message: 'Enseignant non trouvé.' };

    let totalHours = 0;
    unpaidLogs.forEach(id => {
      const l = presenceLogs.find(log => log.id === id);
      if (l) totalHours += l.hours;
    });

    const netAmount = totalHours * teacher.hourlyRate;
    if (netAmount <= 0) return { success: false, message: 'Aucune heure impayée à régler.' };

    // Mark logs as paid
    setPresenceLogs(prev => prev.map(l => {
      if (unpaidLogs.includes(l.id)) {
        return { ...l, paidStatus: 'paid' };
      }
      return l;
    }));

    // Record as administrative expense
    addExpense(
      `Salaire Enseignant - ${teacher.name}`,
      netAmount,
      `Règlement de ${totalHours} heures de cours validées à ${teacher.hourlyRate} FCFA / Heure.`
    );

    return { success: true, amountPaid: netAmount, hoursCount: totalHours };
  };

  const promoteStudent = (studentId: string, toClassLevelId: string) => {
    const activeYear = years.find(y => y.status === 'active')?.id || 'y2';
    const nextClass = classes.find(c => c.id === toClassLevelId);
    if (!nextClass) return { success: false, message: 'Classe cible invalide.' };

    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          classLevelId: toClassLevelId,
          academicYearId: activeYear,
          tuitionFee: nextClass.tuitionFee,
          amountPaid: 0,
          isFullyPaid: false
        };
      }
      return s;
    }));

    // Clean old grades for current class level & initialize grades for new class levels
    const classCourses = courses.filter(c => c.classLevelId === toClassLevelId);
    setGrades(prev => {
      const filtered = prev.filter(g => g.studentId !== studentId);
      const newGrades = classCourses.map(course => ({
        id: `g_${studentId}_${course.id}`,
        studentId,
        courseId: course.id,
        classGrades: [],
        examGrade: null,
        secondSessionGrade: null,
        isSubmitted: false
      }));
      return [...filtered, ...newGrades];
    });

    return { success: true };
  };

  // --- TEACHER MUTATORS ---
  const saveGrades = (courseId: string, gradeEdits: { studentId: string; classGrades: number[]; examGrade: number | null; secondSessionGrade: number | null }[]) => {
    setGrades(prev => prev.map(g => {
      if (g.courseId === courseId) {
        const match = gradeEdits.find(ed => ed.studentId === g.studentId);
        if (match) {
          // If already submitted in database, lock its modification
          if (g.isSubmitted) return g;
          return {
            ...g,
            classGrades: match.classGrades,
            examGrade: match.examGrade,
            secondSessionGrade: match.secondSessionGrade
          };
        }
      }
      return g;
    }));
  };

  const submitGradesFinal = (courseId: string) => {
    setGrades(prev => prev.map(g => {
      if (g.courseId === courseId) {
        return { ...g, isSubmitted: true };
      }
      return g;
    }));
  };

  const handleTeacherPointage = (teacherId: string, courseId: string, hours: number) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return { success: false, message: 'Cours invalide' };

    const newLog: PresenceLog = {
      id: 'pr_' + Date.now(),
      teacherId,
      courseId,
      date: new Date().toISOString().split('T')[0],
      hours,
      status: 'present',
      verifiedByScolarite: false,
      paidStatus: 'unpaid'
    };
    setPresenceLogs(prev => [...prev, newLog]);
    return { success: true, log: newLog };
  };

  const uploadCourseFile = (teacherId: string, courseId: string, title: string, description: string, fileName: string) => {
    const newFile: CourseFile = {
      id: 'file_' + Date.now(),
      teacherId,
      courseId,
      title,
      description,
      fileUrl: fileName,
      uploadDate: new Date().toISOString().split('T')[0],
      fileSize: '1.2 MB'
    };
    setCourseFiles(prev => [...prev, newFile]);
    return newFile;
  };

  // --- SUPER ADMIN MUTATORS ---
  const addUser = (name: string, email: string, role: SystemUser['role'], associatedId?: string, password?: string) => {
    const newUser: SystemUser = {
      id: 'u_' + Date.now(),
      name,
      email,
      role,
      associatedId,
      username: email,
      password
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const deleteUser = (userId: string) => {
    // Keep at least one super admin
    const accountToDelete = users.find(u => u.id === userId);
    if (accountToDelete?.role === 'super_admin' && users.filter(u => u.role === 'super_admin').length <= 1) {
      return { success: false, message: 'Impossible de supprimer le dernier Super Administrateur.' };
    }
    setUsers(prev => prev.filter(u => u.id !== userId));
    return { success: true };
  };

  return {
    campuses,
    directors,
    years,
    filieres,
    classes,
    teachers,
    courses,
    maquettes,
    students,
    schedules,
    grades,
    presenceLogs,
    payments,
    expenses,
    courseFiles,
    users,
    notifications,

    // generic DB reset
    resetDatabase,
    createAcademicYear,
    setActiveAcademicYear,
    notifyTuitionReminder,
    notifyParentsForPublishedGrades,

    // DG
    validateMaquette,
    createCampus,
    createDirector,
    assignDirectorToCampus,

    // DA
    createMaquette,
    createSchedule,
    assignTeacherToCourse,

    // Scolarite
    saveStudent,
    trackTeacherPresence,
    verifyPresenceLogByScolarite,
    createClassLevel,
    createFiliere,

    // Compta
    recordPayment,
    addExpense,
    payTeacher,
    promoteStudent,

    // Teacher
    saveGrades,
    submitGradesFinal,
    handleTeacherPointage,
    uploadCourseFile,

    // Super Admin
    addUser,
    deleteUser
  };
}
