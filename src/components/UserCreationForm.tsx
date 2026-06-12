import React, { useState } from 'react';
import { X } from 'lucide-react';

interface UserCreationFormProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export default function UserCreationForm({ onClose, onSubmit }: UserCreationFormProps) {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sexe: 'Masculin',
    dateNaissance: '',
    nationalite: 'Ivoirienne',
    role: 'Scolarité',
    campus: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-800">Créer un utilisateur</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Row 1 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nom <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="nom"
                required
                placeholder="Nom"
                value={formData.nom}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prénom(s) <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="prenom"
                required
                placeholder="Prénoms"
                value={formData.prenom}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>

            {/* Row 2 */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                name="email"
                required
                placeholder="email@uist.ci"
                value={formData.email}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>

            {/* Row 3 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sexe</label>
              <select
                name="sexe"
                value={formData.sexe}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 bg-white focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              >
                <option value="Masculin">Masculin</option>
                <option value="Féminin">Féminin</option>
              </select>
            </div>

            {/* Row 4 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date de naissance</label>
              <input
                type="date"
                name="dateNaissance"
                placeholder="jj/mm/aaaa"
                value={formData.dateNaissance}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nationalité</label>
              <input
                type="text"
                name="nationalite"
                value={formData.nationalite}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>

            {/* Row 5 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Rôle <span className="text-red-500">*</span></label>
              <select
                name="role"
                required
                value={formData.role}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 bg-white focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              >
                <option value="Scolarité">Scolarité</option>
                <option value="Directeur">Directeur</option>
                <option value="DG">DG</option>
                <option value="Enseignant">Enseignant</option>
                <option value="Comptabilité">Comptabilité</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Campus <span className="text-red-500">*</span></label>
              <select
                name="campus"
                required
                value={formData.campus}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 bg-white focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              >
                <option value="">Sélectionner...</option>
                <option value="Abidjan">Abidjan</option>
                <option value="Bouaké">Bouaké</option>
              </select>
            </div>

            {/* Row 6 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe <span className="text-red-500">*</span></label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Confirmer <span className="text-red-500">*</span></label>
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue"
              />
            </div>
          </div>
          
          <div className="mt-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-univ-blue text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Créer l'utilisateur
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
