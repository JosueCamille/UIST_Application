import { useState, FormEvent } from 'react';
import { Student, Payment, Teacher, PresenceLog, Expense, ClassLevel, Filiere } from '../types';
import { DollarSign, Wallet, FileText, Plus, CheckCircle2, TrendingUp, ArrowDownRight, Tag, Milestone, Mail, Lock } from 'lucide-react';
import { printElementById } from '../utils/printDocument';
import { printHtmlDocument } from '../utils/exportDocument';

interface RoleComptabiliteProps {
  students: Student[];
  payments: Payment[];
  teachers: Teacher[];
  presenceLogs: PresenceLog[];
  expenses: Expense[];
  classes: ClassLevel[];
  filieres: Filiere[];
  recordPayment: (studentId: string, amount: number, paymentMode: Payment['paymentMode']) => { success: boolean; message?: string; payment?: Payment };
  addExpense: (category: string, amount: number, description: string) => any;
  payTeacher: (teacherId: string, unpaidLogs: string[]) => { success: boolean; message?: string; amountPaid?: number };
  promoteStudent: (studentId: string, toClassLevelId: string) => { success: boolean; message?: string };
  notifyTuitionReminder: (studentId: string) => { success: boolean; message?: string };
}

export default function RoleComptabilite({
  students,
  payments,
  teachers,
  presenceLogs,
  expenses,
  classes,
  filieres,
  recordPayment,
  addExpense,
  payTeacher,
  promoteStudent,
  notifyTuitionReminder
}: RoleComptabiliteProps) {
  const [activeTab, setActiveTab] = useState<'payments' | 'teacher_pay' | 'expenses' | 'promotion' | 'reminders' | 'staff_pay'>('payments');

  // Record payment form states
  const [payStudentId, setPayStudentId] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [payMode, setPayMode] = useState<Payment['paymentMode']>('Wave');

  // Expense form states
  const [expCategory, setExpCategory] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [staffName, setStaffName] = useState('');
  const [staffAmount, setStaffAmount] = useState('');
  const [staffDescription, setStaffDescription] = useState('');

  // Level promotion form state
  const [promoStudentId, setPromoStudentId] = useState('');
  const [promoTargetClassId, setPromoTargetClassId] = useState('');

  // Active receipt print receipt state
  const [activePrintedPayment, setActivePrintedPayment] = useState<Payment | null>(null);

  // Computations
  const totalRevenues = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netCofre = totalRevenues - totalExpenses;
  const unpaidStudents = students.filter(student => student.tuitionFee > student.amountPaid);

  const getReceiptSnapshot = (payment: Payment) => {
    const student = students.find(s => s.id === payment.studentId);
    const studentPayments = payments.filter(p => p.studentId === payment.studentId);
    const paymentIndex = studentPayments.findIndex(p => p.id === payment.id);
    const paymentsUntilReceipt = paymentIndex >= 0 ? studentPayments.slice(0, paymentIndex + 1) : [payment];
    const totalPaidAtReceipt = paymentsUntilReceipt.reduce((sum, p) => sum + p.amount, 0);
    const remainingAfterReceipt = Math.max(0, (student?.tuitionFee || 0) - totalPaidAtReceipt);

    return { student, totalPaidAtReceipt, remainingAfterReceipt };
  };

  const activeReceiptSnapshot = activePrintedPayment ? getReceiptSnapshot(activePrintedPayment) : null;

  // Record payment submission
  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!payStudentId || !payAmount) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const amt = Number(payAmount);
    if (amt <= 0) {
      alert('Montant invalide.');
      return;
    }

    const res = recordPayment(payStudentId, amt, payMode);
    if (res.success && res.payment) {
      setActivePrintedPayment(res.payment);
      setPayAmount('');
      setPayStudentId('');
    } else {
      alert(res.message || 'Une erreur est survenue.');
    }
  };

  // Record expense submission
  const handleExpenseSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!expCategory || !expAmount) return;
    addExpense(expCategory, Number(expAmount), expDesc);
    setExpCategory('');
    setExpAmount('');
    setExpDesc('');
    alert('Dépense enregistrée et amortie !');
  };

  const handleStaffPaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!staffName || !staffAmount) return;
    addExpense(`Paie Personnel - ${staffName}`, Number(staffAmount), staffDescription || 'Paiement du personnel administratif');
    setStaffName('');
    setStaffAmount('');
    setStaffDescription('');
    alert('Paiement du personnel enregistré dans les dépenses.');
  };

  const printTuitionReminder = (student: Student) => {
    const rest = Math.max(0, student.tuitionFee - student.amountPaid);
    printHtmlDocument('Relance scolarite', `
      <div class="header">
        <img class="logo" src="/logo/logo-UIST.png" alt="Logo UIST" />
        <div>
          <h2>Relance de scolarite</h2>
          <p class="muted">Abidjan, le ${new Date().toLocaleDateString()}</p>
        </div>
      </div>
      <p>A l'attention de <strong>${student.parentName}</strong></p>
      <p><strong>Objet :</strong> relance pour regularisation des frais de scolarite de ${student.name}</p>
      <p>Madame, Monsieur,</p>
      <p>Le dossier financier de l'etudiant(e) <strong>${student.name}</strong>, matricule <strong>${student.matricule}</strong>, presente un reste a payer de <strong>${rest.toLocaleString()} FCFA</strong>.</p>
      <p>Montant annuel : ${student.tuitionFee.toLocaleString()} FCFA<br/>Montant deja regle : ${student.amountPaid.toLocaleString()} FCFA<br/>Reste a payer : ${rest.toLocaleString()} FCFA</p>
      <p>Merci de vous rapprocher du service Comptabilite afin de regulariser la situation.</p>
      <p style="margin-top: 32px;"><strong>Service Comptabilite UIST APP</strong></p>
    `);
  };

  // Promote student submission
  const handlePromotionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!promoStudentId || !promoTargetClassId) return;
    const res = promoteStudent(promoStudentId, promoTargetClassId);
    if (res.success) {
      alert('L\'étudiant a été promu avec succès dans la classe supérieure ! Son compte frais d\'études a été réinitialisé pour l\'année active.');
      setPromoStudentId('');
      setPromoTargetClassId('');
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Financial health report bar */}
      <div className="bg-gradient-to-r from-univ-dark to-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-500 text-univ-dark text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Service Comptabilité & Trésorerie
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">Contrôle Comptable Universitaire</h1>
          <p className="text-slate-300 text-xs mt-1">Perception des scolarités, gestion des factures et dépenses, édition de reçus d'encaissement réglementaires.</p>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
          {['payments', 'teacher_pay', 'staff_pay', 'expenses', 'reminders', 'promotion'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-univ-blue text-white shadow-sm' : 'hover:bg-slate-700 text-slate-350'
              }`}
            >
              {tab === 'payments' && 'Versements & Reçus'}
              {tab === 'teacher_pay' && 'Paye de Profs'}
              {tab === 'staff_pay' && 'Paye Personnel'}
              {tab === 'expenses' && 'Dépenses'}
              {tab === 'reminders' && 'Relances'}
              {tab === 'promotion' && 'Passage Niveau'}
            </button>
          ))}
        </div>
      </div>

      {/* Finance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Encaissé (Revenus)</span>
            <h4 className="text-2xl font-black font-mono text-emerald-600 mt-1">{totalRevenues.toLocaleString()} F</h4>
          </div>
          <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
            <TrendingUp size={18} />
          </div>
        </div>

        <div className="bg-white border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Dépensé (Charges)</span>
            <h4 className="text-2xl font-black font-mono text-univ-red mt-1">{totalExpenses.toLocaleString()} F</h4>
          </div>
          <div className="bg-red-50 p-2 rounded-lg text-univ-red">
            <ArrowDownRight size={18} />
          </div>
        </div>

        <div className="bg-white border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Solde Net Coffre</span>
            <h4 className="text-2xl font-black font-mono text-univ-blue mt-1">{netCofre.toLocaleString()} F</h4>
          </div>
          <div className="bg-blue-50 p-2 rounded-lg text-univ-blue">
            <Wallet size={18} />
          </div>
        </div>
      </div>

      {/* Panel Selectors */}
      {activeTab === 'payments' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800">Caisse d'Encaissement des Inscriptions</h3>
            <p className="text-xs text-slate-500">Mettre à jour la scolarité d'un étudiant par un dépôt sécurisé. Un reçu cacheté est généré automatiquement.</p>
            
            <form onSubmit={handlePaymentSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="sm:col-span-2 bg-slate-50 border p-4.5 rounded-xl space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Étudiant Débiteur *</label>
                  <select
                    required
                    value={payStudentId}
                    onChange={e => setPayStudentId(e.target.value)}
                    className="w-full text-xs border rounded p-2 bg-white"
                  >
                    <option value="">-- Sélectionner l'Étudiant --</option>
                    {students.map(s => {
                      const remain = s.tuitionFee - s.amountPaid;
                      return (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.matricule}) — Reste : {remain.toLocaleString()} FCFA
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Montant Versé *</label>
                    <input
                      type="number"
                      required
                      placeholder="Ex: 200000"
                      value={payAmount}
                      onChange={e => setPayAmount(e.target.value)}
                      className="w-full text-xs border rounded p-2 bg-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Mode de Paiement *</label>
                    <select
                      value={payMode}
                      onChange={e => setPayMode(e.target.value as any)}
                      className="w-full text-xs border rounded p-2 bg-white"
                    >
                      <option value="Wave">Wave Mobile Money</option>
                      <option value="EcoBank">EcoBank Virement</option>
                      <option value="OraBank">OraBank Chèque</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-univ-blue hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition"
              >
                + Encaisser & Notifier
              </button>
            </form>

            <div className="border-t pt-4">
              <h4 className="font-semibold text-xs text-slate-650 mb-2">Dernières Opérations Financières</h4>
              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b font-bold text-slate-400">
                      <th className="py-2">N° Reçu</th>
                      <th className="py-2">Date</th>
                      <th className="py-2">Étudiant</th>
                      <th className="py-2">Versement</th>
                      <th className="py-2">Mode</th>
                      <th className="py-2 text-right">Facture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-slate-600">
                    {payments.map(pay => {
                      const matchedSt = students.find(s => s.id === pay.studentId);
                      return (
                        <tr key={pay.id} className="hover:bg-slate-50">
                          <td className="py-2.5 font-mono font-bold text-univ-blue">{pay.receiptNumber}</td>
                          <td className="py-2.5 font-mono">{pay.date}</td>
                          <td className="py-2.5 font-semibold">{matchedSt ? matchedSt.name : 'Inconnu'}</td>
                          <td className="py-2.5 font-mono font-bold text-emerald-600">+{pay.amount.toLocaleString()} F</td>
                          <td className="py-2.5">{pay.paymentMode}</td>
                          <td className="py-2.5 text-right">
                            <button
                              onClick={() => setActivePrintedPayment(pay)}
                              className="px-2 py-0.5 bg-slate-100 hover:bg-univ-blue hover:text-white rounded text-[10px]"
                            >
                              Éditer Reçu
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Receipt dialog simulator */}
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-800">Reçu d'Encaissement Officiel</h3>
            
            {activePrintedPayment ? (
              <div className="space-y-4">
                {/* Visual receipt layout */}
                <div id="receipt-printable" className="border-2 border-dashed border-univ-dark p-4 bg-slate-50/50 space-y-4 text-xs font-mono">
                  <div className="text-center border-b pb-2">
                    <img src="/logo/logo-UIST.png" alt="Logo UIST" className="h-14 object-contain mx-auto mb-2" />
                    <span className="text-[9px] text-slate-500">Service de Comptabilité Académique</span>
                    <p className="text-[10px] mt-1 font-bold">REÇU DE COMMERCE N° {activePrintedPayment.receiptNumber}</p>
                  </div>

                  <div className="space-y-1 text-[11px]">
                    <p>Date : {activePrintedPayment.date}</p>
                    <p>Étudiant : {activeReceiptSnapshot?.student?.name}</p>
                    <p>Matricule : {activeReceiptSnapshot?.student?.matricule}</p>
                    <p>Frais annuels : <span className="font-bold">{(activeReceiptSnapshot?.student?.tuitionFee || 0).toLocaleString()} FCFA</span></p>
                    <p>Versement : <span className="font-bold underline">{activePrintedPayment.amount.toLocaleString()} FCFA</span></p>
                    <p>Total déjà réglé : <span className="font-bold text-emerald-700">{(activeReceiptSnapshot?.totalPaidAtReceipt || 0).toLocaleString()} FCFA</span></p>
                    <p>Reste à payer : <span className="font-bold text-univ-red">{(activeReceiptSnapshot?.remainingAfterReceipt || 0).toLocaleString()} FCFA</span></p>
                    <p>Mode : {activePrintedPayment.paymentMode}</p>
                  </div>

                  <div className="border-t pt-2 text-[10px] text-slate-500 text-center">
                    <p>Un Mail de notification a été envoyé aux parents d'élèves rattachés pour validation légale.</p>
                    <p className="mt-2 font-mono text-[8px]">Sceau Admin - UIST</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => printElementById('receipt-printable', `Reçu ${activePrintedPayment.receiptNumber}`)}
                    className="grow py-2 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
                  >
                    Imprimer Reçu
                  </button>
                  <button
                    onClick={() => setActivePrintedPayment(null)}
                    className="px-3 bg-slate-100 hover:bg-slate-205 text-slate-505 rounded-lg text-xs"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center bg-slate-50 rounded-xl text-slate-400 text-xs">
                Sélectionnez une facture ou effectuez un versement à gauche pour éditer le reçu comptable officiel de l'UIST.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Teacher wages calculator */}
      {activeTab === 'teacher_pay' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-800 font-display">Calcul Automatique des Salaires Enseignants</h3>
          <p className="text-xs text-slate-500">
            Pour payer un enseignant, le système comptabilise automatiquement ses feuilles d'émargement préalablement approuvées par le responsable Scolarité.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teachers.map(teach => {
              const unpaidLogs = presenceLogs.filter(l => l.teacherId === teach.id && l.verifiedByScolarite && l.paidStatus === 'unpaid');
              const totalHours = unpaidLogs.reduce((sum, l) => sum + l.hours, 0);
              const wageDue = totalHours * teach.hourlyRate;

              return (
                <div key={teach.id} className="border rounded-xl p-4 bg-slate-50/50 flex flex-col justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{teach.name}</h4>
                    <p className="text-xs text-slate-400">{teach.phone}</p>
                    <div className="mt-2 text-xs space-y-1">
                      <p>Heures validées impayées : <strong className="font-mono">{totalHours} hrs</strong></p>
                      <p>Taux de vacance : <strong className="font-mono">{teach.hourlyRate.toLocaleString()} FCFA / hr</strong></p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex justify-between items-center bg-transparent">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block">Montant Dû</span>
                      <strong className="text-sm font-mono text-slate-800">{wageDue.toLocaleString()} FCFA</strong>
                    </div>

                    <button
                      disabled={wageDue <= 0}
                      onClick={() => {
                        const logIds = unpaidLogs.map(l => l.id);
                        const res = payTeacher(teach.id, logIds);
                        if (res.success) {
                          alert(`Salaire payé avec succès d'un montant net de ${res.amountPaid?.toLocaleString()} FCFA !`);
                        }
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                        wageDue > 0 ? 'bg-univ-blue text-white hover:bg-slate-800' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Payer les {totalHours}h
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Expenses report tab */}
      {activeTab === 'expenses' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-850">Livre des Dépenses de Fonctionnement</h3>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b font-bold text-slate-400 text-slate-400 uppercase">
                    <th className="py-2 pl-2">Rubrique</th>
                    <th className="py-2">Description</th>
                    <th className="py-2">Date</th>
                    <th className="py-2 text-right">Montant Amorti</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-650">
                  {expenses.map(exp => (
                    <tr key={exp.id} className="hover:bg-slate-50">
                      <td className="py-2.5 pl-2 font-bold text-univ-red">{exp.category}</td>
                      <td className="py-2.5 italic text-slate-500">{exp.description}</td>
                      <td className="py-2.5 font-mono text-xs">{exp.date}</td>
                      <td className="py-2.5 text-right font-mono font-bold">-{exp.amount.toLocaleString()} F</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-univ-red">
              <Tag size={18} />
              <h3 className="font-display font-bold text-slate-850">Saisir Frais Universitaire</h3>
            </div>
            <form onSubmit={handleExpenseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Catégorie / Fournisseur *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Facture Senelec, Internet Orange"
                  value={expCategory}
                  onChange={e => setExpCategory(e.target.value)}
                  className="w-full text-xs border rounded p-2"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">Montant Décaissé (FCFA) *</label>
                <input
                  type="number"
                  required
                  placeholder="Ex: 80000"
                  value={expAmount}
                  onChange={e => setExpAmount(e.target.value)}
                  className="w-full text-xs border rounded p-2 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">Justificatif / Note explicative</label>
                <textarea
                  placeholder="Énergies automne, reprographie pour dossiers..."
                  value={expDesc}
                  onChange={e => setExpDesc(e.target.value)}
                  className="w-full text-xs border rounded p-2 h-16"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-univ-red hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition"
              >
                Déduire des finances régulières
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'staff_pay' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4 max-w-2xl mx-auto">
          <div className="flex items-center gap-2 text-univ-blue">
            <Wallet size={22} />
            <h3 className="font-display font-bold text-lg text-slate-800">Paiement du Personnel Administratif</h3>
          </div>
          <p className="text-xs text-slate-500">Enregistrez une paie du personnel hors enseignants. Le montant est automatiquement ajoute aux depenses.</p>
          <form onSubmit={handleStaffPaymentSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Nom du membre du personnel *</label>
              <input value={staffName} onChange={e => setStaffName(e.target.value)} required className="w-full text-xs border rounded p-2" placeholder="Ex: Assistant administratif" />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Montant a payer (FCFA) *</label>
              <input type="number" value={staffAmount} onChange={e => setStaffAmount(e.target.value)} required className="w-full text-xs border rounded p-2 font-mono" placeholder="Ex: 150000" />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Description</label>
              <textarea value={staffDescription} onChange={e => setStaffDescription(e.target.value)} className="w-full text-xs border rounded p-2 h-20" placeholder="Mois, service, observation..." />
            </div>
            <button type="submit" className="w-full py-2.5 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition">
              Enregistrer la paie
            </button>
          </form>
        </div>
      )}

      {activeTab === 'reminders' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Relances de Scolarite</h3>
              <p className="text-xs text-slate-500">Impression A4 et notification mail des parents dont le dossier financier n'est pas solde.</p>
            </div>
            <span className="bg-amber-50 text-amber-800 px-2 py-1 rounded-lg text-xs font-bold">{unpaidStudents.length} dossier(s)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {unpaidStudents.map(student => {
              const rest = Math.max(0, student.tuitionFee - student.amountPaid);
              return (
                <div key={student.id} className="p-4 bg-slate-50 border rounded-xl space-y-3">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{student.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono">{student.matricule} - {student.parentEmail}</p>
                  </div>
                  <div className="text-xs space-y-1">
                    <p>Frais annuels : <strong>{student.tuitionFee.toLocaleString()} FCFA</strong></p>
                    <p>Total regle : <strong className="text-emerald-700">{student.amountPaid.toLocaleString()} FCFA</strong></p>
                    <p>Reste : <strong className="text-univ-red">{rest.toLocaleString()} FCFA</strong></p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button onClick={() => printTuitionReminder(student)} className="grow py-2 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition">Imprimer</button>
                    <button
                      onClick={() => {
                        const res = notifyTuitionReminder(student.id);
                        alert(res.success ? 'Relance mail enregistree dans la boite mail.' : res.message);
                      }}
                      className="grow py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 transition"
                    >
                      Envoyer mail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Promotion passage de niveau */}
      {activeTab === 'promotion' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4 max-w-2xl mx-auto">
          <div className="flex items-center gap-2 text-univ-blue">
            <Milestone size={24} />
            <h3 className="font-display font-bold text-lg text-slate-800">Passage de Niveau (Passer en Classe Supérieure)</h3>
          </div>
          <p className="text-xs text-slate-500">
            Cette fonction permet qu'un étudiant réinscrit change d'année académique et commence son nouveau programme pédagogique. Son niveau d'instruction à l'UIST est incrémenté, et son compte de frais de scolarité est ajusté.
          </p>

          <form onSubmit={handlePromotionSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Étudiant concerné *</label>
              <select
                required
                value={promoStudentId}
                onChange={e => setPromoStudentId(e.target.value)}
                className="w-full text-xs border rounded p-2 bg-white"
              >
                <option value="">-- Sélectionner l'Étudiant à promouvoir --</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.matricule}) — Niveau Actuel : {classes.find(cl => cl.id === s.classLevelId)?.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Passer à la classe supérieure *</label>
              <select
                required
                value={promoTargetClassId}
                onChange={e => setPromoTargetClassId(e.target.value)}
                className="w-full text-xs border rounded p-2 bg-white"
              >
                <option value="">-- Sélectionner la classe Cible --</option>
                {classes.map(cl => (
                  <option key={cl.id} value={cl.id}>{cl.name}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-univ-blue text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
            >
              Exécuter la promotion et l'ajustement du compte
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
