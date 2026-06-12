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

export const INITIAL_CAMPUSES: Campus[] = [
  { id: 'c1', name: 'Campus Principal Abidjan', location: 'Cocody Riviera Palmeraie, Abidjan', directorId: 'da1' },
  { id: 'c2', name: 'Campus Bouaké', location: 'Quartier Commerce, Bouaké', directorId: 'da2' }
];

export const INITIAL_DIRECTORS: AcademicDirector[] = [
  { id: 'da1', name: 'Dr. Adebare', email: 'adebare@uist.ci', phone: '+225 07 09 47 87 16', campusId: 'c1' },
  { id: 'da2', name: 'Dr. Konan', email: 'konan@uist.ci', phone: '+225 07 98 99 15 11', campusId: 'c2' }
];

export const INITIAL_YEARS: AcademicYear[] = [
  { id: 'y1', name: '2024-2025', status: 'completed' },
  { id: 'y2', name: '2025-2026', status: 'active' }
];

export const INITIAL_FILIERES: Filiere[] = [
  { id: 'f1', name: 'Développement d\'Application et Web Mobile', description: 'Licence spécialisée en génie logiciel et développement (DAWM)' },
  { id: 'f2', name: 'Réseaux et Génie Logiciel', description: 'Formation réseau et création de systèmes (RGL)' },
  { id: 'f3', name: 'Statistique et Economie Appliquée', description: 'Economie Appliquée et méthodes quantitatives (SEA)' },
  { id: 'f4', name: 'BTS Informatique', description: 'Brevet de technicien supérieur en Informatique' }
];

export const INITIAL_CLASSES: ClassLevel[] = [
  { id: 'cl1', name: 'UIST - Licence 1', filiereId: 'f1', tuitionFee: 1200000 },
  { id: 'cl2', name: 'UIST - Licence 2', filiereId: 'f1', tuitionFee: 1300000 },
  { id: 'cl3', name: '2ITS - Licence 1', filiereId: 'f2', tuitionFee: 1100000 },
  { id: 'cl4', name: '2ITS - Licence 3', filiereId: 'f2', tuitionFee: 1400000 }
];

export const INITIAL_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Prof. Cheikh Anta Ndiaye', email: 'c.ndiaye@uist.ci', phone: '+225 07 12 34 56 78', hourlyRate: 15000, status: 'actif' },
  { id: 't2', name: 'Mme. Mariama Diallo', email: 'm.diallo@uist.ci', phone: '+225 05 23 45 67 89', hourlyRate: 12000, status: 'actif' },
  { id: 't3', name: 'M. Jean-Pierre Gomis', email: 'jp.gomis@uist.ci', phone: '+225 01 34 56 78 90', hourlyRate: 10000, status: 'actif' }
];

export const INITIAL_COURSES: Course[] = [
  // UIST - Licence 1
  { id: 'co1', name: 'Algorithmique & Structures de Données', code: 'INF101', filiereId: 'f1', classLevelId: 'cl1', credits: 6, coef: 3, hoursTotal: 40 },
  { id: 'co2', name: 'Architecture des Ordinateurs', code: 'INF102', filiereId: 'f1', classLevelId: 'cl1', credits: 4, coef: 2, hoursTotal: 30 },
  { id: 'co3', name: 'Mathématiques Discrètes', code: 'MAT101', filiereId: 'f1', classLevelId: 'cl1', credits: 5, coef: 3, hoursTotal: 35 },
  // 2ITS - Licence 3
  { id: 'co4', name: 'Développement Web Avancé (React & Node)', code: 'TEL301', filiereId: 'f2', classLevelId: 'cl4', credits: 6, coef: 4, hoursTotal: 45 },
  { id: 'co5', name: 'Réseaux Mobiles & 5G', code: 'TEL302', filiereId: 'f2', classLevelId: 'cl4', credits: 5, coef: 3, hoursTotal: 40 }
];

export const INITIAL_MAQUETTES: Maquette[] = [
  {
    id: 'm1',
    academicYearId: 'y2',
    classLevelId: 'cl1',
    courses: [
      { courseId: 'co1', coef: 3 },
      { courseId: 'co2', coef: 2 },
      { courseId: 'co3', coef: 3 }
    ],
    status: 'validated',
    redigeParId: 'da1',
    validatedAt: '2025-09-10T11:00:00Z'
  },
  {
    id: 'm2',
    academicYearId: 'y2',
    classLevelId: 'cl4',
    courses: [
      { courseId: 'co4', coef: 4 },
      { courseId: 'co5', coef: 3 }
    ],
    status: 'draft',
    redigeParId: 'da2'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    matricule: 'USR-2025-0001',
    name: 'Khadim Rassoul Fall',
    email: 'khadim.fall@uist.ci',
    phone: '+225 07 88 81 12 22',
    parentName: 'M. Papa Fall',
    parentEmail: 'papa.fall@gmail.com',
    parentPhone: '+225 05 55 44 33 22',
    parentNotify: true,
    filiereId: 'f1',
    classLevelId: 'cl1',
    academicYearId: 'y2',
    registrationDate: '2025-10-01',
    tuitionFee: 1200000,
    amountPaid: 1200000, // Soldé!
    isFullyPaid: true
  },
  {
    id: 's2',
    matricule: 'USR-2025-0002',
    name: 'Aissatou Ba',
    email: 'aissatou.ba@uist.ci',
    phone: '+225 07 99 92 23 33',
    parentName: 'Mme. Ndèye Ba',
    parentEmail: 'ndeye.ba@gmail.com',
    parentPhone: '+225 01 44 43 32 22',
    parentNotify: true,
    filiereId: 'f1',
    classLevelId: 'cl1',
    academicYearId: 'y2',
    registrationDate: '2025-10-02',
    tuitionFee: 1200000,
    amountPaid: 600000, // Non soldé
    isFullyPaid: false
  },
  {
    id: 's3',
    matricule: 'USR-2025-0003',
    name: 'Idrissa Gueye',
    email: 'idrissa.gueye@uist.ci',
    phone: '+225 07 11 13 34 44',
    parentName: 'M. Modou Gueye',
    parentEmail: 'modou.gueye@gmail.com',
    parentPhone: '+225 05 22 21 10 00',
    parentNotify: true,
    filiereId: 'f2',
    classLevelId: 'cl4',
    academicYearId: 'y2',
    registrationDate: '2025-10-04',
    tuitionFee: 1400000,
    amountPaid: 1400000, // Soldé
    isFullyPaid: true
  },
  {
    id: 's4',
    matricule: 'USR-2025-0004',
    name: 'Marie-Hélène Sagna',
    email: 'mh.sagna@uist.ci',
    phone: '+225 07 44 45 56 66',
    parentName: 'M. Pierre Sagna',
    parentEmail: 'pierre.sagna@gmail.com',
    parentPhone: '+225 01 11 12 23 33',
    parentNotify: true,
    filiereId: 'f2',
    classLevelId: 'cl4',
    academicYearId: 'y2',
    registrationDate: '2025-10-05',
    tuitionFee: 1400000,
    amountPaid: 800000, // Non soldé
    isFullyPaid: false
  }
];

export const INITIAL_SCHEDULES: Schedule[] = [
  { id: 'sch1', classLevelId: 'cl1', academicYearId: 'y2', dayOfWeek: 'Lundi', startTime: '08:00', endTime: '10:00', courseId: 'co1', teacherId: 't1', room: 'Salle 101' },
  { id: 'sch2', classLevelId: 'cl1', academicYearId: 'y2', dayOfWeek: 'Mardi', startTime: '10:15', endTime: '12:15', courseId: 'co2', teacherId: 't2', room: 'Salle 102' },
  { id: 'sch3', classLevelId: 'cl1', academicYearId: 'y2', dayOfWeek: 'Mercredi', startTime: '14:00', endTime: '16:00', courseId: 'co3', teacherId: 't3', room: 'Amphi Diop' },
  { id: 'sch4', classLevelId: 'cl4', academicYearId: 'y2', dayOfWeek: 'Jeudi', startTime: '09:00', endTime: '12:00', courseId: 'co4', teacherId: 't1', room: 'Labo Réseaux' },
  { id: 'sch5', classLevelId: 'cl4', academicYearId: 'y2', dayOfWeek: 'Vendredi', startTime: '14:30', endTime: '17:30', courseId: 'co5', teacherId: 't2', room: 'Salle Vidéo-Conf' }
];

export const INITIAL_GRADES: Grade[] = [
  // Khadim Rassoul Fall (s1 - cl1) - Fully paid, gets everything
  { id: 'g1', studentId: 's1', courseId: 'co1', classGrades: [15, 12], examGrade: 14, secondSessionGrade: null, isSubmitted: true },
  { id: 'g2', studentId: 's1', courseId: 'co2', classGrades: [10], examGrade: 11, secondSessionGrade: null, isSubmitted: true },
  { id: 'g3', studentId: 's1', courseId: 'co3', classGrades: [8, 14], examGrade: 12, secondSessionGrade: null, isSubmitted: true },

  // Aissatou Ba (s2 - cl1) - Non-fully paid (only 600K/1200K), note 2eme semestre hidden if not fully paid (she is in L1, semester 2 grades might be blocked)
  { id: 'g4', studentId: 's2', courseId: 'co1', classGrades: [9, 8], examGrade: 8, secondSessionGrade: null, isSubmitted: true }, // avg class is 8.5 * 0.4 + 8 * 0.6 = 8.2 (fails)
  { id: 'g5', studentId: 's2', courseId: 'co2', classGrades: [14], examGrade: 12, secondSessionGrade: null, isSubmitted: false }, // draft
  { id: 'g6', studentId: 's2', courseId: 'co3', classGrades: [6, 8], examGrade: 7, secondSessionGrade: null, isSubmitted: true },  // avg class is 7 * 0.4 + 7 * 0.6 = 7.0 (fails)

  // Idrissa Gueye (s3 - cl4)
  { id: 'g7', studentId: 's3', courseId: 'co4', classGrades: [16, 15], examGrade: 15, secondSessionGrade: null, isSubmitted: true },
  { id: 'g8', studentId: 's3', courseId: 'co5', classGrades: [12, 13], examGrade: 11, secondSessionGrade: null, isSubmitted: true },

  // Marie-Hélène Sagna (s4 - cl4)
  { id: 'g9', studentId: 's4', courseId: 'co4', classGrades: [8, 10], examGrade: 7, secondSessionGrade: null, isSubmitted: true }, // avg class is 9 * 0.4 + 7 * 0.6 = 7.8 (fails)
  { id: 'g10', studentId: 's4', courseId: 'co5', classGrades: [12], examGrade: 13, secondSessionGrade: null, isSubmitted: true }
];

export const INITIAL_PRESENCE: PresenceLog[] = [
  { id: 'p1', teacherId: 't1', courseId: 'co1', date: '2025-11-03', hours: 4, status: 'present', verifiedByScolarite: true, paidStatus: 'paid' },
  { id: 'p2', teacherId: 't1', courseId: 'co1', date: '2025-11-10', hours: 4, status: 'present', verifiedByScolarite: true, paidStatus: 'unpaid' },
  { id: 'p3', teacherId: 't2', courseId: 'co2', date: '2025-11-04', hours: 3, status: 'present', verifiedByScolarite: true, paidStatus: 'paid' },
  { id: 'p4', teacherId: 't3', courseId: 'co3', date: '2025-11-05', hours: 2, status: 'present', verifiedByScolarite: false, paidStatus: 'unpaid' },
  { id: 'p5', teacherId: 't1', courseId: 'co4', date: '2025-11-06', hours: 3, status: 'present', verifiedByScolarite: true, paidStatus: 'unpaid' }
];

export const INITIAL_PAYMENTS: Payment[] = [
  { id: 'pay1', studentId: 's1', amount: 600000, paymentMode: 'EcoBank', date: '2025-10-02', receiptNumber: 'REC-2025-001', academicYearId: 'y2' },
  { id: 'pay2', studentId: 's1', amount: 600000, paymentMode: 'Wave', date: '2025-11-05', receiptNumber: 'REC-2025-045', academicYearId: 'y2' },
  { id: 'pay3', studentId: 's2', amount: 600000, paymentMode: 'OraBank', date: '2025-10-03', receiptNumber: 'REC-2025-002', academicYearId: 'y2' },
  { id: 'pay4', studentId: 's3', amount: 1400000, paymentMode: 'EcoBank', date: '2025-10-01', receiptNumber: 'REC-2025-003', academicYearId: 'y2' },
  { id: 'pay5', studentId: 's4', amount: 800000, paymentMode: 'Wave', date: '2025-10-10', receiptNumber: 'REC-2025-015', academicYearId: 'y2' }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'e1', category: 'Électricité Senelec', amount: 125000, description: 'Facture électricité Octobre Campus Plateau', date: '2025-11-01' },
  { id: 'e2', category: 'Matériel didactique', amount: 350000, description: 'Achat de marqueurs, cahiers et prises pour labos', date: '2025-11-05' },
  { id: 'e3', category: 'Maintenance climatisation', amount: 85000, description: 'Réparation climatiseur salle des profs Cocody', date: '2025-11-07' }
];

export const INITIAL_COURSE_FILES: CourseFile[] = [
  { id: 'f1', teacherId: 't1', courseId: 'co1', title: 'Cours 1 - Introduction à la complexité algorithmique', description: 'Concepts généraux de O(n), o(n), Theta(n). Applications directes.', fileUrl: 'intro_complexite.pdf', uploadDate: '2025-11-01', fileSize: '1.4 MB' },
  { id: 'f2', teacherId: 't1', courseId: 'co1', title: 'TD 1 - Récursivité et Diviser pour Régner', description: 'Exercices et solutions suggérées pour le tri fusion et tri rapide.', fileUrl: 'td1_recursivite.pdf', uploadDate: '2025-11-08', fileSize: '850 KB' },
  { id: 'f3', teacherId: 't2', courseId: 'co2', title: 'Chapitre 3 - Représentation des données en binaire', description: 'Entiers signés / non signés, flottants IEEE 754 et décodage.', fileUrl: 'chap3_binaire.pdf', uploadDate: '2025-11-05', fileSize: '2.1 MB' }
];

export const INITIAL_USERS: SystemUser[] = [
  { id: 'u1', name: 'Alassane Tall (Super Admin)', email: 'admin@uist.edu', role: 'super_admin' },
  { id: 'u2', name: 'Madame Ndèye Amy Fall (DG)', email: 'dg@uist.edu', role: 'dg' },
  { id: 'u3', name: 'Dr. Amadou Diop (DA Abidjan)', email: 'a.diop@uist.ci', role: 'da', associatedId: 'da1' },
  { id: 'u4', name: 'Dr. Fatou Sow (DA Bouaké)', email: 'f.sow@uist.ci', role: 'da', associatedId: 'da2' },
  { id: 'u5', name: 'Moussa Ndiaye (Scolarité)', email: 'scolarite@uist.edu', role: 'scolarite' },
  { id: 'u6', name: 'Babacar Sy (Comptabilité)', email: 'compta@uist.edu', role: 'comptabilite' },
  { id: 'u7', name: 'Prof. Cheikh Anta Ndiaye (Enseignant)', email: 'c.ndiaye@uist.ci', role: 'enseignant', associatedId: 't1' },
  { id: 'u8', name: 'Khadim Rassoul Fall (Étudiant)', email: 'khadim.fall@uist.ci', role: 'etudiant', associatedId: 's1' },
  { id: 'u9', name: 'Mme. Ndèye Ba (Parent d\'Aissatou)', email: 'ndeye.ba@gmail.com', role: 'parent', associatedId: 's2' }
];
