export type RoleUtilisateur = 'SUPER_ADMIN' | 'DG' | 'DIRECTEUR' | 'SCOLARITE' | 'COMPTABILITE' | 'COMMUNICATION' | 'RH' | 'ENSEIGNANT' | 'ETUDIANT' | 'PARENT';

export interface CampusDetail {
  id: string;
  code: string;
  nom: string;
  ville: string;
  adresse: string;
  isPrincipal: boolean;
}

export interface UtilisateurDetail {
  id: string;
  matricule: string;
  nom: string;
  prenoms: string;
  email: string;
  telephone: string;
  sexe: 'Masculin' | 'Féminin';
  dateNaissance: string;
  nationalite: string;
  role: RoleUtilisateur;
  campusId?: string;
}

export interface ReleveNotesData {
  anneeUniversitaire: string;
  niveau: string;
  etudiant: {
    nomPrenoms: string;
    dateNaissance: string;
    sexe: 'M' | 'F';
    matriculeMesrs: string;
    filiere: string;
  };
  semestres: {
    nom: string;
    ues: {
      intitule: string;
      credit: number;
      moyenne: number;
      mention: string;
      decision: string;
      annee: string;
    }[];
    totalCredits: string;
    moyenne: number;
  }[];
  bilan: {
    moyenneAnnuelle: number;
    totalCreditsCumules: number;
    rang: number | string;
    decision: string;
  };
}

export interface Campus {
  id: string;
  name: string;
  location: string;
  directorId?: string;
}

export interface AcademicDirector {
  id: string;
  name: string;
  email: string;
  phone: string;
  campusId?: string;
}

export interface AcademicYear {
  id: string;
  name: string; // e.g., "2025-2026"
  status: 'active' | 'completed';
}

export interface Filiere {
  id: string;
  name: string; // e.g., "UIST", "2ITS", "Génie Logiciel", "Management"
  description: string;
}

export interface ClassLevel {
  id: string;
  name: string; // e.g., "Licence 1", "Licence 2", "Master 1"
  filiereId: string;
  tuitionFee: number; // base tuition fee
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'actif' | 'inactif';
  hourlyRate: number; // e.g., 5000 FCFA / hour
}

export interface Course {
  id: string;
  name: string; // e.g., "Algorithmique", "Réseaux"
  code: string; // e.g., "INF101"
  filiereId: string;
  classLevelId: string;
  credits: number;
  coef: number;
  hoursTotal: number;
}

export interface Maquette {
  id: string;
  academicYearId: string;
  classLevelId: string;
  courses: {
    courseId: string;
    coef: number;
  }[];
  status: 'draft' | 'validated';
  redigeParId: string; // Academic Director ID
  validatedAt?: string;
}

export interface Student {
  id: string;
  matricule: string;
  name: string;
  email: string;
  phone: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  parentNotify: boolean;
  filiereId: string;
  classLevelId: string;
  academicYearId: string;
  registrationDate: string;
  tuitionFee: number; // what they must pay
  amountPaid: number; // sum of payments
  isFullyPaid: boolean; // whether amountPaid >= tuitionFee
}

export interface StudentProgress {
  studentId: string;
  fromClassLevelId: string;
  toClassLevelId: string;
  academicYearId: string;
  date: string;
}

export interface Schedule {
  id: string;
  classLevelId: string;
  academicYearId: string;
  dayOfWeek: 'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi';
  startTime: string; // "08:00"
  endTime: string;   // "10:00"
  courseId: string;
  teacherId: string;
  room: string;
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  classGrades: number[]; // Classwork/duty notes (e.g., [12, 14])
  examGrade: number | null; // Exam mark out of 20
  secondSessionGrade: number | null; // Remedial 2nd session exam grade out of 20
  isSubmitted: boolean; // Teacher submits and cannot modify thereafter
}

export interface PresenceLog {
  id: string;
  teacherId: string;
  courseId: string;
  date: string;
  hours: number;
  status: 'present' | 'absent' | 'justified';
  verifiedByScolarite: boolean;
  paidStatus: 'unpaid' | 'paid';
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  paymentMode: 'Wave' | 'EcoBank' | 'OraBank';
  date: string;
  receiptNumber: string;
  academicYearId: string;
}

export interface Expense {
  id: string;
  category: string; // e.g., "Électricité", "Matériel de bureau", "Réparation"
  amount: number;
  description: string;
  date: string;
}

export interface CourseFile {
  id: string;
  teacherId: string;
  courseId: string;
  title: string;
  description: string;
  fileUrl: string; // simulated or base64 or custom text
  uploadDate: string;
  fileSize: string;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'dg' | 'da' | 'scolarite' | 'comptabilite' | 'enseignant' | 'etudiant' | 'parent';
  associatedId?: string; // id representing either Teacher, Student, parent's student, or DA depending on the role
  username?: string;
  password?: string;
}
