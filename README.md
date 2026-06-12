# UIST APP

Portail universitaire multi-roles pour la gestion UIST / 2ITS.

## Fonctionnalites

- Authentification par roles
- Tableaux de bord Direction, Scolarite, Comptabilite, Enseignant, Etudiant et Parent
- Connexion locale a la base WampServer `uist2its`
- Gestion des filieres, classes, maquettes, paiements, bulletins, PV et impressions A4

## Prerequis

- Node.js
- WampServer lance
- Base de donnees MariaDB/MySQL `uist2its`
- Acces local MySQL : utilisateur `root`, mot de passe vide

## Lancer l'application

```powershell
cd "C:\Users\JosueCamille\Documents\UIST APP"
npm.cmd install
npm.cmd run dev
```

Frontend : http://localhost:3000
API locale : http://localhost:4000

## Configuration

Les parametres par defaut sont dans `.env.example`.
