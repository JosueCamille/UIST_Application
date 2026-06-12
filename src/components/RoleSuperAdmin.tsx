import { useState } from 'react';
import { SystemUser } from '../types';
import { ShieldAlert, Trash2, UserPlus, Database, Lock, CheckCircle2 } from 'lucide-react';
import UserCreationForm from './UserCreationForm';

interface RoleSuperAdminProps {
  users: SystemUser[];
  addUser: (name: string, email: string, role: SystemUser['role'], associatedId?: string, password?: string) => any;
  deleteUser: (userId: string) => { success: boolean; message?: string };
  resetDatabase: () => void;
}

export default function RoleSuperAdmin({
  users,
  addUser,
  deleteUser,
  resetDatabase
}: RoleSuperAdminProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'maintenance' | 'compta_restriction'>('users');
  const [showCreationForm, setShowCreationForm] = useState(false);

  const [formMsg, setFormMsg] = useState<string | null>(null);

  const handleUserCreated = (data: any) => {
    const roleMap: Record<string, SystemUser['role']> = {
      'Scolarité': 'scolarite',
      Scolarite: 'scolarite',
      Directeur: 'da',
      DG: 'dg',
      Enseignant: 'enseignant',
      'Comptabilité': 'comptabilite',
      Comptabilite: 'comptabilite'
    };

    addUser(
      `${data.nom} ${data.prenom}`,
      data.email,
      roleMap[data.role] || 'scolarite',
      data.campus || undefined,
      data.password
    );
    
    setFormMsg('Compte utilisateur ajouté avec succès !');
    setShowCreationForm(false);
    setTimeout(() => setFormMsg(null), 3000);
  };

  const handleDeleteUser = (id: string) => {
    const res = deleteUser(id);
    if (!res.success) {
      alert(res.message);
    } else {
      alert('Utilisateur supprimé.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin top info */}
      <div className="bg-gradient-to-r from-univ-red to-red-950 text-white rounded-2xl p-6 shadow-sm border border-slate-200/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-red-500 text-white text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
            Service Super Administrateur & IT
          </span>
          <h1 className="text-2xl font-display font-bold mt-2">DSI - Console Système UIST</h1>
          <p className="text-red-100 text-xs mt-1">
            Supervision de l'infrastructure, provisionnement des privilèges d'accès initiaux, maintenance des bases locales.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['users', 'maintenance', 'compta_restriction'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-univ-red shadow-sm font-bold' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {tab === 'users' && 'Droit d\'accès (Utilisateurs)'}
              {tab === 'maintenance' && 'Maintenance de la Database'}
              {tab === 'compta_restriction' && 'Accès Comptabilité'}
            </button>
          ))}
        </div>
      </div>

      {formMsg && (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-sm flex items-center gap-2 border border-emerald-100">
          <CheckCircle2 size={16} className="text-emerald-500" />
          <span>{formMsg}</span>
        </div>
      )}

      {/* Users management */}
      {activeTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800">Gestion des Identités et Titulaires d'Accès</h3>
                <p className="text-xs text-slate-500">Comptes d'accès initiaux créés en première utilisation pour l'accès aux différentes interfaces pivots.</p>
              </div>
              <button 
                onClick={() => setShowCreationForm(true)}
                className="px-4 py-2 bg-univ-blue text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
              >
                + Ajouter Utilisateur
              </button>
            </div>
            
            <div className="overflow-x-auto text-xs mt-4">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b font-medium text-slate-400 uppercase">
                    <th className="py-2">Titulaires</th>
                    <th className="py-2">Identifiant de Connexion</th>
                    <th className="py-2">Rôle Pivot</th>
                    <th className="py-2 text-right">Sécurité</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-650">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50">
                      <td className="py-3 font-semibold text-slate-800">{u.name}</td>
                      <td className="py-1 font-mono text-xs">{u.email}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          u.role === 'super_admin' ? 'bg-red-100 text-univ-red' :
                          u.role === 'dg' ? 'bg-blue-105 text-univ-blue' :
                          u.role === 'da' ? 'bg-slate-100 text-slate-700' : 'bg-slate-50 text-slate-600'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-1 text-slate-400 hover:text-univ-red hover:bg-red-50 rounded transition"
                          title="Révoquer l'accès"
                        >
                          <Trash2 size={14} className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-slate-50 border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-800">Statistiques rapides</h3>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex justify-between border-b pb-1">
                <span>Total Utilisateurs</span>
                <span className="font-bold">{users.length}</span>
              </li>
              <li className="flex justify-between border-b pb-1">
                <span>Directeurs</span>
                <span className="font-bold">{users.filter(u => u.role === 'da').length}</span>
              </li>
              <li className="flex justify-between border-b pb-1">
                <span>Enseignants</span>
                <span className="font-bold">{users.filter(u => u.role === 'enseignant').length}</span>
              </li>
              <li className="flex justify-between border-b pb-1">
                <span>Scolarité</span>
                <span className="font-bold">{users.filter(u => u.role === 'scolarite').length}</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Maintenance tab */}
      {activeTab === 'maintenance' && (
        <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4 max-w-xl mx-auto text-center">
          <Database className="text-univ-red mx-auto" size={48} />
          <h3 className="font-display font-bold text-lg text-slate-800">Maintenance des Structures Locales</h3>
          <p className="text-xs text-slate-500 leading-normal">
            La maintenance permet de purger les données orphelines, de nettoyer l'historique et de réinitialiser la base de données de démonstration de l'UIST avec les valeurs d'usine.
          </p>

          <div className="pt-4 border-t flex flex-col gap-2">
            <button
              onClick={() => {
                const conf = window.confirm("Cette action restaurera les données d'usine par défaut. Toutes vos modifications en cours (étudiants ajoutés, notes, paiements rédigés) seront effacées. Continuer ?");
                if (conf) {
                  resetDatabase();
                  alert("La base de données locale de l'UIST a été restaurée avec succès !");
                }
              }}
              className="py-2.5 px-4 bg-univ-red hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition"
            >
              Restaurer la Base d'Usine
            </button>
          </div>
        </div>
      )}

      {/* Strict accounting restriction test tab */}
      {activeTab === 'compta_restriction' && (
        <div className="bg-white border rounded-xl p-6 shadow-sm max-w-lg mx-auto text-center space-y-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-univ-red">
            <Lock size={32} />
          </div>
          <h3 className="font-display font-black text-xl text-slate-800">🔒 Sécurité Sceau : Portefeuille Verrouillé</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Conformément aux spécifications strictes du règlement de sécurité de l'application UIST :
          </p>
          <div className="bg-red-50 p-4 rounded-xl text-xs text-univ-red text-left border border-red-100 italic space-y-1">
            <p className="font-bold">• Règle de barrière SG-5 :</p>
            <p>"Le Super Administrateur a accès à l'ensemble du système pour assurer la maintenance technique mais n'a pas d'accès direct au volet comptabilité pour des contraintes d'audit financier et de séparation des pouvoirs."</p>
          </div>
          <p className="text-[11px] text-slate-400">Le volet Comptable est accessible uniquement avec des identifiants comptables autorisés.</p>
        </div>
      )}

      {showCreationForm && (
        <UserCreationForm
          onClose={() => setShowCreationForm(false)}
          onSubmit={handleUserCreated}
        />
      )}
    </div>
  );
}
export {};
