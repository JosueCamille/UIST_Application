import React from 'react';
import { ReleveNotesData } from '../types';

interface ReleveNotesTemplateProps {
  data: ReleveNotesData;
}

export default function ReleveNotesTemplate({ data }: ReleveNotesTemplateProps) {
  return (
    <div className="bg-white p-6 sm:p-12 max-w-4xl mx-auto shadow-2xl border border-slate-200 printable-releve flex flex-col min-h-[1056px] text-slate-800">
      {/* Header section */}
      <div className="flex justify-between items-start mb-6">
        <div className="text-left w-1/3 text-[10px] sm:text-xs">
          <p className="font-bold text-slate-700">MINISTERE DE L'ENSEIGNEMENT SUPERIEUR</p>
          <p className="font-bold text-slate-700 uppercase">ET DE LA RECHERCHE SCIENTIFIQUE</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-20 h-14 bg-white rounded border border-slate-200 flex items-center justify-center p-1">
              <img src="/logo/logo-UIST.png" alt="Logo UIST" className="max-h-full max-w-full object-contain" />
            </div>
          </div>
        </div>

        <div className="text-center flex-1 flex flex-col items-center">
          <h1 className="text-xl font-bold text-teal-800 mt-4 tracking-wider underline decoration-2 underline-offset-4">RELEVE DE NOTES</h1>
          <h2 className="text-sm font-bold text-slate-800 mt-2 tracking-widest uppercase">NIVEAU : {data.niveau}</h2>
        </div>

        <div className="text-right w-1/3 text-[10px] sm:text-xs">
          <p className="font-bold text-slate-700">REPUBLIQUE DE COTE D'IVOIRE</p>
          <p className="italic text-[10px] mt-1 text-slate-600">Union - Discipline - Travail</p>
        </div>
      </div>

      <div className="text-center border-y border-dashed border-slate-400 py-2 mb-6">
        <h3 className="text-sm font-bold uppercase tracking-wider">ANNÉE UNIVERSITAIRE {data.anneeUniversitaire}</h3>
      </div>

      {/* Student Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs sm:text-sm border border-slate-800 p-0">
        <div className="p-2 border-r border-slate-800">
          <div className="grid grid-cols-[120px_1fr] mb-2">
            <span className="font-semibold">Nom et prénoms :</span>
            <span className="font-mono bg-slate-100 px-2 rounded uppercase">{data.etudiant.nomPrenoms}</span>
          </div>
          <div className="grid grid-cols-[120px_1fr] mb-2">
            <span className="font-semibold">Date de naissance :</span>
            <span className="font-mono bg-slate-100 px-2 rounded uppercase">{data.etudiant.dateNaissance}</span>
          </div>
          <div className="grid grid-cols-[120px_1fr]">
            <span className="font-semibold">Sexe :</span>
            <span className="font-mono bg-slate-100 px-2 rounded">{data.etudiant.sexe}</span>
          </div>
        </div>
        <div className="p-2">
          <div className="grid grid-cols-[100px_1fr] mb-2">
            <span className="font-semibold">Matricule MESRS :</span>
            <span className="font-mono bg-slate-100 px-2 rounded uppercase">{data.etudiant.matriculeMesrs}</span>
          </div>
          <div className="grid grid-cols-[100px_1fr] h-full items-start">
            <span className="font-semibold">Filière :</span>
            <span className="font-bold uppercase text-[10px] sm:text-xs pt-0.5 leading-tight">
              {data.etudiant.filiere}
            </span>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="flex-1">
        <table className="w-full text-xs text-left border-collapse border border-slate-800">
          <thead>
            <tr className="border-b border-slate-800 text-center">
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50 w-8"></th>
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50">Unités d'Enseignements (UE)</th>
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50 w-16">Crédit</th>
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50 w-20">MOY.UE</th>
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50 w-24">MENTION</th>
              <th className="p-2 border-r border-slate-800 font-bold bg-slate-50 w-24">DECISION</th>
              <th className="p-2 font-bold bg-slate-50 w-24">ANNEE</th>
            </tr>
          </thead>
          <tbody>
            {data.semestres.map((semestre, sIdx) => (
              <React.Fragment key={sIdx}>
                {semestre.ues.map((ue, uIdx) => (
                  <tr key={`${sIdx}-${uIdx}`} className="border-b border-slate-300">
                    {uIdx === 0 && (
                      <td rowSpan={semestre.ues.length + 1} className="p-2 font-bold uppercase text-center align-middle whitespace-nowrap bg-slate-100 border-r border-slate-800 w-8" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                        {semestre.nom}
                      </td>
                    )}
                    <td className="p-2 border-r border-slate-800 font-bold uppercase text-[10px] align-middle">{ue.intitule}</td>
                    <td className="p-2 border-r border-slate-800 text-center font-mono align-middle">{ue.credit}</td>
                    <td className="p-2 border-r border-slate-800 text-center font-mono font-semibold align-middle">{ue.moyenne.toFixed(2).replace('.', ',')}</td>
                    <td className="p-2 border-r border-slate-800 text-center font-semibold text-[10px] uppercase align-middle">{ue.mention}</td>
                    <td className="p-2 border-r border-slate-800 text-center text-[10px] uppercase align-middle">{ue.decision}</td>
                    <td className="p-2 text-center text-[10px] font-mono align-middle">{ue.annee}</td>
                  </tr>
                ))}
                {/* Semestre Totals Row */}
                <tr className="border-b-2 border-slate-800 bg-slate-100 font-bold">
                  <td className="p-2 border-r border-slate-800 uppercase text-right text-[10px]">MOYENNE {semestre.nom}</td>
                  <td className="p-2 border-r border-slate-800 text-center font-mono">{semestre.totalCredits}</td>
                  <td className="p-2 border-r border-slate-800 text-center font-mono">{semestre.moyenne.toFixed(2).replace('.', ',')}</td>
                  <td className="p-2 border-r border-slate-800 text-center">---</td>
                  <td className="p-2 border-r border-slate-800 text-center">---</td>
                  <td className="p-2 text-center">---</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Bilan section */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <table className="w-full text-xs text-left border-collapse border border-slate-800">
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="p-2 font-semibold border-r border-slate-800 w-1/2">Moyenne annuelle :</td>
                <td className="p-2 font-mono font-bold text-center bg-slate-50">{data.bilan.moyenneAnnuelle.toFixed(2).replace('.', ',')}</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="p-2 font-semibold border-r border-slate-800">Total des crédits cumulés :</td>
                <td className="p-2 font-mono font-bold text-center bg-slate-50">{data.bilan.totalCreditsCumules}</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="p-2 font-semibold border-r border-slate-800">Rang :</td>
                <td className="p-2 font-mono font-bold text-center bg-slate-50">{data.bilan.rang}</td>
              </tr>
              <tr>
                <td className="p-2 font-semibold border-r border-slate-800 bg-slate-50">Décision après délibération :</td>
                <td className="p-2 font-bold text-center uppercase text-red-700 bg-red-50/50">{data.bilan.decision}</td>
              </tr>
            </tbody>
          </table>
          
          <div className="mt-4 text-[10px] text-slate-500 space-y-1">
            <p className="font-bold text-univ-blue">UIST</p>
            <p>Cocody Riviera Palmeraie</p>
            <p className="font-bold">Contact :</p>
            <p className="font-mono">07 09 47 87 16<br/>07 98 99 15 11</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end pt-4 pr-12 relative">
          <p className="text-xs font-semibold mb-1">Abidjan le 14 Octobre 2024</p>
          <p className="text-xs font-bold underline mb-8">Directeur Académique</p>
          <div className="absolute top-16 right-8 opacity-40 transform -rotate-12 pointer-events-none text-center">
             <div className="w-32 h-32 rounded-full border-4 border-slate-300 flex items-center justify-center flex-col p-2">
                <p className="text-[10px] font-bold text-slate-400">Le DR. ADEBARE</p>
                <p className="text-[8px] font-bold text-slate-400">P/ O Directeur Académique</p>
             </div>
          </div>
          <div className="mt-16 text-[10px] font-bold">
            Email : <span className="font-normal text-blue-600">univ.uist@gmail.com</span>
          </div>
        </div>
      </div>
      
    </div>
  );
}
