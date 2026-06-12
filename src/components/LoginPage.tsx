import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (role: any, specificId?: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const testAccounts = [
    { role: 'dg', user: 'dg', pass: 'dg1234', specificId: undefined },
    { role: 'da', specificId: 'da1', user: 'da.abidjan', pass: 'da1234' },
    { role: 'da', specificId: 'da2', user: 'da.bouake', pass: 'da1234' },
    { role: 'enseignant', specificId: 't1', user: 'enseignant', pass: 'ens1234' },
    { role: 'scolarite', user: 'scolarite', pass: 'sco1234', specificId: undefined },
    { role: 'comptabilite', user: 'compta', pass: 'compta1234', specificId: undefined },
    { role: 'etudiant', specificId: 's1', user: 'etudiant', pass: 'etu1234' },
    { role: 'parent', specificId: 's2', user: 'parent', pass: 'parent123' },
    { role: 'super_admin', user: 'admin', pass: 'admin123', specificId: undefined },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const account = testAccounts.find(a => a.user === username && a.pass === password);
    if (account) {
      setError('');
      onLogin(account.role, account.specificId);
      return;
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        setError('Identifiants incorrects');
        return;
      }

      const user = await response.json();
      setError('');
      onLogin(user.role, user.associatedId);
    } catch {
      setError('Impossible de joindre la base de données locale');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-univ-blue selection:text-white">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden min-h-[500px]">
        <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center min-h-[500px]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
            <div className="h-14 w-24 bg-white rounded-xl border border-slate-200 flex items-center justify-center p-1 shadow">
              <img src="/logo/logo-UIST.png" alt="Logo UIST" className="max-h-full max-w-full object-contain" />
            </div>
            <div>
              <h1 className="font-bold text-lg sm:text-xl tracking-tight text-slate-800 uppercase">Portail Authentification</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Accès sécurisé</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nom d'utilisateur</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Identifiant"
                className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="********"
                className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:border-univ-blue focus:ring-1 focus:ring-univ-blue outline-none transition-all"
              />
            </div>

            {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 bg-univ-blue hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-md hover:shadow-lg mt-2"
            >
              Se connecter
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
            <p>Accès sécurisé réservé au personnel et aux étudiants de l'UIST.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
