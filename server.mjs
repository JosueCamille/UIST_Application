import express from 'express';
import mysql from 'mysql2/promise';
import crypto from 'node:crypto';

const app = express();
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'uist2its',
  waitForConnections: true,
  connectionLimit: 10
};

const pool = mysql.createPool(dbConfig);

async function ensureAppStateTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS uist_app_state (
      state_key varchar(100) NOT NULL PRIMARY KEY,
      state_value longtext NOT NULL,
      updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
}

async function readAppState() {
  await ensureAppStateTable();
  const [rows] = await pool.query('SELECT state_key, state_value FROM uist_app_state');
  return rows.reduce((state, row) => {
    try {
      state[row.state_key] = JSON.parse(row.state_value);
    } catch {
      state[row.state_key] = row.state_value;
    }
    return state;
  }, {});
}

async function writeAppState(state) {
  await ensureAppStateTable();
  const entries = Object.entries(state || {});
  if (entries.length === 0) return;

  await Promise.all(entries.map(([key, value]) => pool.query(
    `
      INSERT INTO uist_app_state (state_key, state_value)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE state_value = VALUES(state_value)
    `,
    [key, JSON.stringify(value)]
  )));
}

const roleMap = {
  SUPER_ADMIN: 'super_admin',
  DG: 'dg',
  DIRECTEUR: 'da',
  SCOLARITE: 'scolarite',
  COMPTABILITE: 'comptabilite',
  ENSEIGNANT: 'enseignant',
  ETUDIANT: 'etudiant',
  PARENT: 'parent'
};

function dateOnly(value) {
  if (!value) return new Date().toISOString().split('T')[0];
  return new Date(value).toISOString().split('T')[0];
}

function verifyDjangoPassword(rawPassword, encodedPassword = '') {
  const [algorithm, iterations, salt, hash] = encodedPassword.split('$');
  if (algorithm !== 'pbkdf2_sha256' || !iterations || !salt || !hash) return false;

  const computed = crypto
    .pbkdf2Sync(rawPassword, salt, Number(iterations), 32, 'sha256')
    .toString('base64');

  if (computed.length !== hash.length) return false;
  return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(hash));
}

app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT DATABASE() AS database_name');
    res.json({ ok: true, database: rows[0]?.database_name || dbConfig.database });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

app.get('/api/app-state', async (_req, res) => {
  try {
    res.json(await readAppState());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/app-state', async (req, res) => {
  try {
    await writeAppState(req.body || {});
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'Identifiant et mot de passe requis.' });
    }

    const savedState = await readAppState();
    const appUser = Array.isArray(savedState.users)
      ? savedState.users.find(user => (
          (user.username === username || user.email === username) &&
          user.password === password
        ))
      : null;

    if (appUser) {
      return res.json({
        id: appUser.id,
        name: appUser.name,
        email: appUser.email,
        role: appUser.role,
        associatedId: appUser.associatedId
      });
    }

    const [rows] = await pool.query(
      'SELECT id, username, email, first_name, last_name, role, password FROM users_utilisateur WHERE (username = ? OR email = ?) AND est_actif = 1 LIMIT 1',
      [username, username]
    );
    const user = rows[0];

    if (!user || !verifyDjangoPassword(password, user.password)) {
      return res.status(401).json({ message: 'Identifiants incorrects.' });
    }

    res.json({
      id: user.id,
      name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
      email: user.email,
      role: roleMap[user.role] || 'etudiant',
      associatedId: user.id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/bootstrap', async (_req, res) => {
  try {
    const [
      [campusRows],
      [yearRows],
      [filiereRows],
      [levelRows],
      [filiereLevelRows],
      [userRows],
      [courseRows],
      [maquetteRows],
      [paymentRows],
      [expenseRows],
      [scheduleRows]
    ] = await Promise.all([
      pool.query('SELECT * FROM core_campus WHERE est_actif = 1 ORDER BY nom'),
      pool.query('SELECT * FROM core_anneeacademique ORDER BY est_active DESC, date_debut DESC'),
      pool.query('SELECT * FROM academic_filiere WHERE est_active = 1 ORDER BY code'),
      pool.query('SELECT * FROM academic_niveauetude ORDER BY ordre'),
      pool.query('SELECT filiere_id, niveauetude_id FROM academic_filiere_niveaux'),
      pool.query('SELECT id, username, first_name, last_name, email, telephone, role, campus_id FROM users_utilisateur WHERE est_actif = 1 ORDER BY role, first_name'),
      pool.query(`
        SELECT
          ec.id,
          em.code_ecue,
          em.intitule,
          em.credits,
          em.heures_cm,
          em.heures_td,
          em.heures_tp,
          mi.filiere_id,
          mi.niveau_id
        FROM maquettes_ecuemaquette em
        INNER JOIN maquettes_uemaquette um ON um.id = em.ue_maquette_id
        INNER JOIN maquettes_maquetteinstitutionnelle mi ON mi.id = um.maquette_id
        LEFT JOIN maquettes_ecue ec ON ec.ecue_maquette_id = em.id
        ORDER BY em.code_ecue
      `),
      pool.query('SELECT * FROM maquettes_maquetteinstitutionnelle ORDER BY date_creation DESC'),
      pool.query(`
        SELECT p.*, df.etudiant_id, df.annee_academique_id
        FROM finance_paiement p
        LEFT JOIN finance_dossierfinancier df ON df.id = p.dossier_financier_id
        ORDER BY p.date_paiement DESC
      `),
      pool.query('SELECT * FROM finance_depense ORDER BY date_depense DESC'),
      pool.query('SELECT * FROM scheduling_emploidutemps ORDER BY jour, heure_debut')
    ]);

    const firstYearId = yearRows[0]?.id || 'y2';
    const firstClassId = filiereLevelRows[0]
      ? `${filiereLevelRows[0].filiere_id}_${filiereLevelRows[0].niveauetude_id}`
      : 'cl1';
    const firstFiliereId = filiereRows[0]?.id || 'f1';

    const campuses = campusRows.map(campus => ({
      id: campus.id,
      name: campus.nom,
      location: [campus.adresse, campus.ville].filter(Boolean).join(', ') || campus.ville || campus.code,
      directorId: campus.directeur_id || undefined
    }));

    const years = yearRows.map(year => ({
      id: year.id,
      name: year.libelle,
      status: year.est_active ? 'active' : 'completed'
    }));

    const filieres = filiereRows.map(filiere => ({
      id: filiere.id,
      name: filiere.nom,
      description: filiere.description || filiere.objectifs || filiere.debouches || filiere.code
    }));

    const levelById = new Map(levelRows.map(level => [level.id, level]));
    const filiereById = new Map(filiereRows.map(filiere => [filiere.id, filiere]));
    const classes = filiereLevelRows.map(link => {
      const level = levelById.get(link.niveauetude_id);
      const filiere = filiereById.get(link.filiere_id);
      return {
        id: `${link.filiere_id}_${link.niveauetude_id}`,
        name: `${filiere?.code || 'FILIERE'} - ${level?.code || 'Niveau'}`,
        filiereId: link.filiere_id,
        tuitionFee: Number(filiere?.frais_scolarite_annuel || 0) || 1200000
      };
    });

    const users = userRows.map(user => ({
      id: user.id,
      name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
      email: user.email || `${user.username}@uist.local`,
      role: roleMap[user.role] || 'etudiant',
      associatedId: user.id
    }));

    const directors = userRows
      .filter(user => user.role === 'DIRECTEUR' || user.role === 'DG')
      .map(user => ({
        id: user.id,
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
        email: user.email || '',
        phone: user.telephone || '',
        campusId: user.campus_id || undefined
      }));

    const teachers = userRows
      .filter(user => user.role === 'ENSEIGNANT')
      .map(user => ({
        id: user.id,
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
        email: user.email || '',
        phone: user.telephone || '',
        status: 'actif',
        hourlyRate: 10000
      }));

    const students = userRows
      .filter(user => user.role === 'ETUDIANT')
      .map((user, index) => ({
        id: user.id,
        matricule: user.username || user.id,
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username,
        email: user.email || '',
        phone: user.telephone || '',
        parentName: 'Parent / Tuteur',
        parentEmail: 'parent@uist.ci',
        parentPhone: '',
        parentNotify: true,
        filiereId: firstFiliereId,
        classLevelId: firstClassId,
        academicYearId: firstYearId,
        registrationDate: dateOnly(user.date_joined),
        tuitionFee: classes[0]?.tuitionFee || 1200000,
        amountPaid: 0,
        isFullyPaid: false
      }));

    const courses = courseRows.map(course => ({
      id: course.id || course.code_ecue,
      name: course.intitule,
      code: course.code_ecue,
      filiereId: course.filiere_id,
      classLevelId: `${course.filiere_id}_${course.niveau_id}`,
      credits: Number(course.credits || 0),
      coef: 1,
      hoursTotal: Number(course.heures_cm || 0) + Number(course.heures_td || 0) + Number(course.heures_tp || 0)
    }));

    const maquettes = maquetteRows.map(maquette => ({
      id: maquette.id,
      academicYearId: firstYearId,
      classLevelId: `${maquette.filiere_id}_${maquette.niveau_id}`,
      courses: courses
        .filter(course => course.classLevelId === `${maquette.filiere_id}_${maquette.niveau_id}`)
        .map(course => ({ courseId: course.id, coef: course.coef })),
      status: maquette.statut === 'PUBLIEE' ? 'validated' : 'draft',
      redigeParId: maquette.creee_par_id || directors[0]?.id || '',
      validatedAt: maquette.date_publication ? new Date(maquette.date_publication).toISOString() : undefined
    }));

    const payments = paymentRows
      .filter(payment => payment.etudiant_id)
      .map(payment => ({
        id: payment.id,
        studentId: payment.etudiant_id,
        amount: Number(payment.montant || 0),
        paymentMode: payment.mode_paiement === 'VIREMENT' ? 'EcoBank' : payment.mode_paiement === 'CHEQUE' ? 'OraBank' : 'Wave',
        date: dateOnly(payment.date_paiement),
        receiptNumber: payment.numero_recu,
        academicYearId: payment.annee_academique_id || firstYearId
      }));

    const expenses = expenseRows.map(expense => ({
      id: expense.id,
      category: expense.categorie || expense.libelle,
      amount: Number(expense.montant || 0),
      description: expense.note || expense.libelle,
      date: dateOnly(expense.date_depense)
    }));

    const schedules = scheduleRows.map(schedule => ({
      id: schedule.id,
      classLevelId: firstClassId,
      academicYearId: schedule.annee_academique_id || firstYearId,
      dayOfWeek: schedule.jour,
      startTime: String(schedule.heure_debut).slice(0, 5),
      endTime: String(schedule.heure_fin).slice(0, 5),
      courseId: schedule.ecue_id || courses[0]?.id || '',
      teacherId: schedule.enseignant_id || teachers[0]?.id || '',
      room: schedule.salle_id || 'Salle'
    }));

    const databaseState = {
      campuses,
      directors,
      years,
      filieres,
      classes,
      teachers,
      courses,
      maquettes,
      students,
      grades: [],
      presenceLogs: [],
      payments,
      expenses,
      schedules,
      courseFiles: [],
      users
    };

    const savedState = await readAppState();
    res.json({ ...databaseState, ...savedState });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const port = Number(process.env.API_PORT || 4000);
app.listen(port, () => {
  console.log(`UIST API connected to ${dbConfig.database} on http://localhost:${port}`);
});
