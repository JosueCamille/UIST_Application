/*
 Navicat Premium Data Transfer

 Source Server         : DB LOCAL
 Source Server Type    : MySQL
 Source Server Version : 100422 (10.4.22-MariaDB)
 Source Host           : localhost:3306
 Source Schema         : uist2its

 Target Server Type    : MySQL
 Target Server Version : 100422 (10.4.22-MariaDB)
 File Encoding         : 65001

 Date: 26/05/2026 10:39:42
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for academic_filiere
-- ----------------------------
DROP TABLE IF EXISTS `academic_filiere`;
CREATE TABLE `academic_filiere`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `grade` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_active` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `debouches` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `objectifs` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `frais_scolarite_annuel` decimal(10, 2) NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `code`(`code` ASC) USING BTREE,
  INDEX `academic_filiere_cree_par_id_abdc2562_fk_users_utilisateur_id`(`cree_par_id` ASC) USING BTREE,
  CONSTRAINT `academic_filiere_cree_par_id_abdc2562_fk_users_utilisateur_id` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of academic_filiere
-- ----------------------------
INSERT INTO `academic_filiere` VALUES ('022d5f295927482f8a626d98c5bd4175', 'DRT', 'Droit', 'LICENCE', '', 1, '2026-04-27 03:44:33.961000', '066528795ec14feeb0cd2e4de649bfdb', 'Avocat, Magistrat, Juriste d\'entreprise', 'Former des juristes complets', 0.00);
INSERT INTO `academic_filiere` VALUES ('10b0838504a04e4d969198d178f4a1f4', 'DAWM', 'Développement d\'Applications Web et Mobiles', 'LICENCE', '', 1, '2026-04-27 03:44:33.941000', '066528795ec14feeb0cd2e4de649bfdb', 'Développeur web, Développeur mobile, Freelance', 'Former des développeurs web et mobile compétents', 0.00);
INSERT INTO `academic_filiere` VALUES ('4a30abe869cf4cac89a55757ce1e71c4', 'BTS-INFO', 'Informatique (BTS)', 'BTS', '', 1, '2026-04-27 03:44:34.009000', '066528795ec14feeb0cd2e4de649bfdb', 'Technicien informatique, Développeur junior', 'Formation pratique en informatique', 0.00);
INSERT INTO `academic_filiere` VALUES ('d2ac22b363d9485596f8a5bd61d2d996', 'GEC', 'Gestion des Entreprises et Commerce', 'LICENCE', '', 1, '2026-04-27 03:44:33.976000', '066528795ec14feeb0cd2e4de649bfdb', 'Chef d\'entreprise, Manager, Commercial', 'Former des gestionnaires et commerçants', 0.00);
INSERT INTO `academic_filiere` VALUES ('d56b6a3c9e064dbda9dae63a313c8dfd', 'RGL', 'Réseaux et Génie Logiciel', 'MASTER', '', 1, '2026-04-27 03:44:33.993000', '066528795ec14feeb0cd2e4de649bfdb', 'Architecte logiciel, Expert réseau', 'Former des experts en réseaux et logiciel', 0.00);

-- ----------------------------
-- Table structure for academic_filiere_campus
-- ----------------------------
DROP TABLE IF EXISTS `academic_filiere_campus`;
CREATE TABLE `academic_filiere_campus`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `academic_filiere_campus_filiere_id_campus_id_ffdefc16_uniq`(`filiere_id` ASC, `campus_id` ASC) USING BTREE,
  INDEX `academic_filiere_campus_campus_id_bf6955e5_fk_core_campus_id`(`campus_id` ASC) USING BTREE,
  CONSTRAINT `academic_filiere_cam_filiere_id_ea631d13_fk_academic_` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `academic_filiere_campus_campus_id_bf6955e5_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of academic_filiere_campus
-- ----------------------------
INSERT INTO `academic_filiere_campus` VALUES (1, '022d5f295927482f8a626d98c5bd4175', '40ff3da33e294bca81f0579b3e8f5f9b');
INSERT INTO `academic_filiere_campus` VALUES (2, '10b0838504a04e4d969198d178f4a1f4', '40ff3da33e294bca81f0579b3e8f5f9b');
INSERT INTO `academic_filiere_campus` VALUES (3, '4a30abe869cf4cac89a55757ce1e71c4', '40ff3da33e294bca81f0579b3e8f5f9b');
INSERT INTO `academic_filiere_campus` VALUES (4, 'd2ac22b363d9485596f8a5bd61d2d996', '40ff3da33e294bca81f0579b3e8f5f9b');
INSERT INTO `academic_filiere_campus` VALUES (5, 'd56b6a3c9e064dbda9dae63a313c8dfd', '40ff3da33e294bca81f0579b3e8f5f9b');

-- ----------------------------
-- Table structure for academic_filiere_niveaux
-- ----------------------------
DROP TABLE IF EXISTS `academic_filiere_niveaux`;
CREATE TABLE `academic_filiere_niveaux`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveauetude_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `academic_filiere_niveaux_filiere_id_niveauetude_id_13cf3c54_uniq`(`filiere_id` ASC, `niveauetude_id` ASC) USING BTREE,
  INDEX `academic_filiere_niv_niveauetude_id_f95e74ba_fk_academic_`(`niveauetude_id` ASC) USING BTREE,
  CONSTRAINT `academic_filiere_niv_filiere_id_87045c37_fk_academic_` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `academic_filiere_niv_niveauetude_id_f95e74ba_fk_academic_` FOREIGN KEY (`niveauetude_id`) REFERENCES `academic_niveauetude` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 14 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of academic_filiere_niveaux
-- ----------------------------
INSERT INTO `academic_filiere_niveaux` VALUES (3, '022d5f295927482f8a626d98c5bd4175', '1a7c8be72b364c338f4cba3d9cfaea1c');
INSERT INTO `academic_filiere_niveaux` VALUES (1, '022d5f295927482f8a626d98c5bd4175', '887da67d9ebd4384b4f10af39378a3c3');
INSERT INTO `academic_filiere_niveaux` VALUES (2, '022d5f295927482f8a626d98c5bd4175', 'bab6fc3f52ae48de95223f0dd0a39930');
INSERT INTO `academic_filiere_niveaux` VALUES (6, '10b0838504a04e4d969198d178f4a1f4', '1a7c8be72b364c338f4cba3d9cfaea1c');
INSERT INTO `academic_filiere_niveaux` VALUES (4, '10b0838504a04e4d969198d178f4a1f4', '887da67d9ebd4384b4f10af39378a3c3');
INSERT INTO `academic_filiere_niveaux` VALUES (5, '10b0838504a04e4d969198d178f4a1f4', 'bab6fc3f52ae48de95223f0dd0a39930');
INSERT INTO `academic_filiere_niveaux` VALUES (8, '4a30abe869cf4cac89a55757ce1e71c4', '570a3d197c8648a19624cfcefb733e00');
INSERT INTO `academic_filiere_niveaux` VALUES (7, '4a30abe869cf4cac89a55757ce1e71c4', 'e53e0ff58f4e48349b0a219b16a65faa');
INSERT INTO `academic_filiere_niveaux` VALUES (11, 'd2ac22b363d9485596f8a5bd61d2d996', '1a7c8be72b364c338f4cba3d9cfaea1c');
INSERT INTO `academic_filiere_niveaux` VALUES (9, 'd2ac22b363d9485596f8a5bd61d2d996', '887da67d9ebd4384b4f10af39378a3c3');
INSERT INTO `academic_filiere_niveaux` VALUES (10, 'd2ac22b363d9485596f8a5bd61d2d996', 'bab6fc3f52ae48de95223f0dd0a39930');
INSERT INTO `academic_filiere_niveaux` VALUES (12, 'd56b6a3c9e064dbda9dae63a313c8dfd', '5ecc1fa917d6436a929f36721355203e');
INSERT INTO `academic_filiere_niveaux` VALUES (13, 'd56b6a3c9e064dbda9dae63a313c8dfd', 'a56dc98c7b9e464abb252049325cadb5');

-- ----------------------------
-- Table structure for academic_niveauetude
-- ----------------------------
DROP TABLE IF EXISTS `academic_niveauetude`;
CREATE TABLE `academic_niveauetude`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `diplome` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ordre` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `code`(`code` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of academic_niveauetude
-- ----------------------------
INSERT INTO `academic_niveauetude` VALUES ('1a7c8be72b364c338f4cba3d9cfaea1c', 'L3', 'LICENCE', 3);
INSERT INTO `academic_niveauetude` VALUES ('570a3d197c8648a19624cfcefb733e00', 'BTS2', 'BTS', 7);
INSERT INTO `academic_niveauetude` VALUES ('5ecc1fa917d6436a929f36721355203e', 'M2', 'MASTER', 5);
INSERT INTO `academic_niveauetude` VALUES ('887da67d9ebd4384b4f10af39378a3c3', 'L1', 'LICENCE', 1);
INSERT INTO `academic_niveauetude` VALUES ('a56dc98c7b9e464abb252049325cadb5', 'M1', 'MASTER', 4);
INSERT INTO `academic_niveauetude` VALUES ('bab6fc3f52ae48de95223f0dd0a39930', 'L2', 'LICENCE', 2);
INSERT INTO `academic_niveauetude` VALUES ('e53e0ff58f4e48349b0a219b16a65faa', 'BTS1', 'BTS', 6);

-- ----------------------------
-- Table structure for audit_auditlog
-- ----------------------------
DROP TABLE IF EXISTS `audit_auditlog`;
CREATE TABLE `audit_auditlog`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ip_address` char(39) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `user_agent` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `modele` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `objet_id` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `donnees_avant` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NULL,
  `donnees_apres` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NULL,
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `timestamp` datetime(6) NOT NULL,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `audit_audit_utilisa_01da50_idx`(`utilisateur_id` ASC, `timestamp` ASC) USING BTREE,
  INDEX `audit_audit_modele_dd8181_idx`(`modele` ASC, `objet_id` ASC) USING BTREE,
  INDEX `audit_audit_action_2a1328_idx`(`action` ASC, `timestamp` ASC) USING BTREE,
  CONSTRAINT `audit_auditlog_utilisateur_id_1d7845f4_fk_users_utilisateur_id` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of audit_auditlog
-- ----------------------------

-- ----------------------------
-- Table structure for auth_group
-- ----------------------------
DROP TABLE IF EXISTS `auth_group`;
CREATE TABLE `auth_group`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `name`(`name` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of auth_group
-- ----------------------------

-- ----------------------------
-- Table structure for auth_group_permissions
-- ----------------------------
DROP TABLE IF EXISTS `auth_group_permissions`;
CREATE TABLE `auth_group_permissions`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `group_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `auth_group_permissions_group_id_permission_id_0cd325b0_uniq`(`group_id` ASC, `permission_id` ASC) USING BTREE,
  INDEX `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm`(`permission_id` ASC) USING BTREE,
  CONSTRAINT `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `auth_group_permissions_group_id_b120cbf9_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of auth_group_permissions
-- ----------------------------

-- ----------------------------
-- Table structure for auth_permission
-- ----------------------------
DROP TABLE IF EXISTS `auth_permission`;
CREATE TABLE `auth_permission`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_type_id` int NOT NULL,
  `codename` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `auth_permission_content_type_id_codename_01ab375a_uniq`(`content_type_id` ASC, `codename` ASC) USING BTREE,
  CONSTRAINT `auth_permission_content_type_id_2f476e4b_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 166 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of auth_permission
-- ----------------------------
INSERT INTO `auth_permission` VALUES (1, 'Can add log entry', 1, 'add_logentry');
INSERT INTO `auth_permission` VALUES (2, 'Can change log entry', 1, 'change_logentry');
INSERT INTO `auth_permission` VALUES (3, 'Can delete log entry', 1, 'delete_logentry');
INSERT INTO `auth_permission` VALUES (4, 'Can view log entry', 1, 'view_logentry');
INSERT INTO `auth_permission` VALUES (5, 'Can add permission', 2, 'add_permission');
INSERT INTO `auth_permission` VALUES (6, 'Can change permission', 2, 'change_permission');
INSERT INTO `auth_permission` VALUES (7, 'Can delete permission', 2, 'delete_permission');
INSERT INTO `auth_permission` VALUES (8, 'Can view permission', 2, 'view_permission');
INSERT INTO `auth_permission` VALUES (9, 'Can add group', 3, 'add_group');
INSERT INTO `auth_permission` VALUES (10, 'Can change group', 3, 'change_group');
INSERT INTO `auth_permission` VALUES (11, 'Can delete group', 3, 'delete_group');
INSERT INTO `auth_permission` VALUES (12, 'Can view group', 3, 'view_group');
INSERT INTO `auth_permission` VALUES (13, 'Can add content type', 4, 'add_contenttype');
INSERT INTO `auth_permission` VALUES (14, 'Can change content type', 4, 'change_contenttype');
INSERT INTO `auth_permission` VALUES (15, 'Can delete content type', 4, 'delete_contenttype');
INSERT INTO `auth_permission` VALUES (16, 'Can view content type', 4, 'view_contenttype');
INSERT INTO `auth_permission` VALUES (17, 'Can add session', 5, 'add_session');
INSERT INTO `auth_permission` VALUES (18, 'Can change session', 5, 'change_session');
INSERT INTO `auth_permission` VALUES (19, 'Can delete session', 5, 'delete_session');
INSERT INTO `auth_permission` VALUES (20, 'Can view session', 5, 'view_session');
INSERT INTO `auth_permission` VALUES (21, 'Can add Blacklisted Token', 6, 'add_blacklistedtoken');
INSERT INTO `auth_permission` VALUES (22, 'Can change Blacklisted Token', 6, 'change_blacklistedtoken');
INSERT INTO `auth_permission` VALUES (23, 'Can delete Blacklisted Token', 6, 'delete_blacklistedtoken');
INSERT INTO `auth_permission` VALUES (24, 'Can view Blacklisted Token', 6, 'view_blacklistedtoken');
INSERT INTO `auth_permission` VALUES (25, 'Can add Outstanding Token', 7, 'add_outstandingtoken');
INSERT INTO `auth_permission` VALUES (26, 'Can change Outstanding Token', 7, 'change_outstandingtoken');
INSERT INTO `auth_permission` VALUES (27, 'Can delete Outstanding Token', 7, 'delete_outstandingtoken');
INSERT INTO `auth_permission` VALUES (28, 'Can view Outstanding Token', 7, 'view_outstandingtoken');
INSERT INTO `auth_permission` VALUES (29, 'Can add Année académique', 8, 'add_anneeacademique');
INSERT INTO `auth_permission` VALUES (30, 'Can change Année académique', 8, 'change_anneeacademique');
INSERT INTO `auth_permission` VALUES (31, 'Can delete Année académique', 8, 'delete_anneeacademique');
INSERT INTO `auth_permission` VALUES (32, 'Can view Année académique', 8, 'view_anneeacademique');
INSERT INTO `auth_permission` VALUES (33, 'Can add Campus', 9, 'add_campus');
INSERT INTO `auth_permission` VALUES (34, 'Can change Campus', 9, 'change_campus');
INSERT INTO `auth_permission` VALUES (35, 'Can delete Campus', 9, 'delete_campus');
INSERT INTO `auth_permission` VALUES (36, 'Can view Campus', 9, 'view_campus');
INSERT INTO `auth_permission` VALUES (37, 'Can add Salle', 10, 'add_salle');
INSERT INTO `auth_permission` VALUES (38, 'Can change Salle', 10, 'change_salle');
INSERT INTO `auth_permission` VALUES (39, 'Can delete Salle', 10, 'delete_salle');
INSERT INTO `auth_permission` VALUES (40, 'Can view Salle', 10, 'view_salle');
INSERT INTO `auth_permission` VALUES (41, 'Can add Utilisateur', 11, 'add_utilisateur');
INSERT INTO `auth_permission` VALUES (42, 'Can change Utilisateur', 11, 'change_utilisateur');
INSERT INTO `auth_permission` VALUES (43, 'Can delete Utilisateur', 11, 'delete_utilisateur');
INSERT INTO `auth_permission` VALUES (44, 'Can view Utilisateur', 11, 'view_utilisateur');
INSERT INTO `auth_permission` VALUES (45, 'Can add Profil Enseignant', 12, 'add_enseignantprofile');
INSERT INTO `auth_permission` VALUES (46, 'Can change Profil Enseignant', 12, 'change_enseignantprofile');
INSERT INTO `auth_permission` VALUES (47, 'Can delete Profil Enseignant', 12, 'delete_enseignantprofile');
INSERT INTO `auth_permission` VALUES (48, 'Can view Profil Enseignant', 12, 'view_enseignantprofile');
INSERT INTO `auth_permission` VALUES (49, 'Can add Profil Étudiant', 13, 'add_etudiantprofile');
INSERT INTO `auth_permission` VALUES (50, 'Can change Profil Étudiant', 13, 'change_etudiantprofile');
INSERT INTO `auth_permission` VALUES (51, 'Can delete Profil Étudiant', 13, 'delete_etudiantprofile');
INSERT INTO `auth_permission` VALUES (52, 'Can view Profil Étudiant', 13, 'view_etudiantprofile');
INSERT INTO `auth_permission` VALUES (53, 'Can add Lien Parent-Étudiant', 14, 'add_lienparentetudiant');
INSERT INTO `auth_permission` VALUES (54, 'Can change Lien Parent-Étudiant', 14, 'change_lienparentetudiant');
INSERT INTO `auth_permission` VALUES (55, 'Can delete Lien Parent-Étudiant', 14, 'delete_lienparentetudiant');
INSERT INTO `auth_permission` VALUES (56, 'Can view Lien Parent-Étudiant', 14, 'view_lienparentetudiant');
INSERT INTO `auth_permission` VALUES (57, 'Can add Parrainage', 15, 'add_parrainage');
INSERT INTO `auth_permission` VALUES (58, 'Can change Parrainage', 15, 'change_parrainage');
INSERT INTO `auth_permission` VALUES (59, 'Can delete Parrainage', 15, 'delete_parrainage');
INSERT INTO `auth_permission` VALUES (60, 'Can view Parrainage', 15, 'view_parrainage');
INSERT INTO `auth_permission` VALUES (61, 'Can add ECUE (Effective)', 16, 'add_ecue');
INSERT INTO `auth_permission` VALUES (62, 'Can change ECUE (Effective)', 16, 'change_ecue');
INSERT INTO `auth_permission` VALUES (63, 'Can delete ECUE (Effective)', 16, 'delete_ecue');
INSERT INTO `auth_permission` VALUES (64, 'Can view ECUE (Effective)', 16, 'view_ecue');
INSERT INTO `auth_permission` VALUES (65, 'Can add ECUE (Maquette)', 17, 'add_ecuemaquette');
INSERT INTO `auth_permission` VALUES (66, 'Can change ECUE (Maquette)', 17, 'change_ecuemaquette');
INSERT INTO `auth_permission` VALUES (67, 'Can delete ECUE (Maquette)', 17, 'delete_ecuemaquette');
INSERT INTO `auth_permission` VALUES (68, 'Can view ECUE (Maquette)', 17, 'view_ecuemaquette');
INSERT INTO `auth_permission` VALUES (69, 'Can add Maquette Campus', 18, 'add_maquettecampus');
INSERT INTO `auth_permission` VALUES (70, 'Can change Maquette Campus', 18, 'change_maquettecampus');
INSERT INTO `auth_permission` VALUES (71, 'Can delete Maquette Campus', 18, 'delete_maquettecampus');
INSERT INTO `auth_permission` VALUES (72, 'Can view Maquette Campus', 18, 'view_maquettecampus');
INSERT INTO `auth_permission` VALUES (73, 'Can add Maquette Institutionnelle', 19, 'add_maquetteinstitutionnelle');
INSERT INTO `auth_permission` VALUES (74, 'Can change Maquette Institutionnelle', 19, 'change_maquetteinstitutionnelle');
INSERT INTO `auth_permission` VALUES (75, 'Can delete Maquette Institutionnelle', 19, 'delete_maquetteinstitutionnelle');
INSERT INTO `auth_permission` VALUES (76, 'Can view Maquette Institutionnelle', 19, 'view_maquetteinstitutionnelle');
INSERT INTO `auth_permission` VALUES (77, 'Can add UE (Effective)', 20, 'add_ue');
INSERT INTO `auth_permission` VALUES (78, 'Can change UE (Effective)', 20, 'change_ue');
INSERT INTO `auth_permission` VALUES (79, 'Can delete UE (Effective)', 20, 'delete_ue');
INSERT INTO `auth_permission` VALUES (80, 'Can view UE (Effective)', 20, 'view_ue');
INSERT INTO `auth_permission` VALUES (81, 'Can add UE (Maquette)', 21, 'add_uemaquette');
INSERT INTO `auth_permission` VALUES (82, 'Can change UE (Maquette)', 21, 'change_uemaquette');
INSERT INTO `auth_permission` VALUES (83, 'Can delete UE (Maquette)', 21, 'delete_uemaquette');
INSERT INTO `auth_permission` VALUES (84, 'Can view UE (Maquette)', 21, 'view_uemaquette');
INSERT INTO `auth_permission` VALUES (85, 'Can add Dette Pédagogique', 22, 'add_dettepedagogique');
INSERT INTO `auth_permission` VALUES (86, 'Can change Dette Pédagogique', 22, 'change_dettepedagogique');
INSERT INTO `auth_permission` VALUES (87, 'Can delete Dette Pédagogique', 22, 'delete_dettepedagogique');
INSERT INTO `auth_permission` VALUES (88, 'Can view Dette Pédagogique', 22, 'view_dettepedagogique');
INSERT INTO `auth_permission` VALUES (89, 'Can add Dossier Académique', 23, 'add_dossieracademique');
INSERT INTO `auth_permission` VALUES (90, 'Can change Dossier Académique', 23, 'change_dossieracademique');
INSERT INTO `auth_permission` VALUES (91, 'Can delete Dossier Académique', 23, 'delete_dossieracademique');
INSERT INTO `auth_permission` VALUES (92, 'Can view Dossier Académique', 23, 'view_dossieracademique');
INSERT INTO `auth_permission` VALUES (93, 'Can add Inscription', 24, 'add_inscription');
INSERT INTO `auth_permission` VALUES (94, 'Can change Inscription', 24, 'change_inscription');
INSERT INTO `auth_permission` VALUES (95, 'Can delete Inscription', 24, 'delete_inscription');
INSERT INTO `auth_permission` VALUES (96, 'Can view Inscription', 24, 'view_inscription');
INSERT INTO `auth_permission` VALUES (97, 'Can add Crédit Capitalisé', 25, 'add_creditcapitalise');
INSERT INTO `auth_permission` VALUES (98, 'Can change Crédit Capitalisé', 25, 'change_creditcapitalise');
INSERT INTO `auth_permission` VALUES (99, 'Can delete Crédit Capitalisé', 25, 'delete_creditcapitalise');
INSERT INTO `auth_permission` VALUES (100, 'Can view Crédit Capitalisé', 25, 'view_creditcapitalise');
INSERT INTO `auth_permission` VALUES (101, 'Can add Fiche d\'Inscription', 26, 'add_ficheinscription');
INSERT INTO `auth_permission` VALUES (102, 'Can change Fiche d\'Inscription', 26, 'change_ficheinscription');
INSERT INTO `auth_permission` VALUES (103, 'Can delete Fiche d\'Inscription', 26, 'delete_ficheinscription');
INSERT INTO `auth_permission` VALUES (104, 'Can view Fiche d\'Inscription', 26, 'view_ficheinscription');
INSERT INTO `auth_permission` VALUES (105, 'Peut valider une fiche d\'inscription', 26, 'valider_fiche');
INSERT INTO `auth_permission` VALUES (106, 'Can add filiere', 27, 'add_filiere');
INSERT INTO `auth_permission` VALUES (107, 'Can change filiere', 27, 'change_filiere');
INSERT INTO `auth_permission` VALUES (108, 'Can delete filiere', 27, 'delete_filiere');
INSERT INTO `auth_permission` VALUES (109, 'Can view filiere', 27, 'view_filiere');
INSERT INTO `auth_permission` VALUES (110, 'Can add niveau etude', 28, 'add_niveauetude');
INSERT INTO `auth_permission` VALUES (111, 'Can change niveau etude', 28, 'change_niveauetude');
INSERT INTO `auth_permission` VALUES (112, 'Can delete niveau etude', 28, 'delete_niveauetude');
INSERT INTO `auth_permission` VALUES (113, 'Can view niveau etude', 28, 'view_niveauetude');
INSERT INTO `auth_permission` VALUES (114, 'Can add Note', 29, 'add_note');
INSERT INTO `auth_permission` VALUES (115, 'Can change Note', 29, 'change_note');
INSERT INTO `auth_permission` VALUES (116, 'Can delete Note', 29, 'delete_note');
INSERT INTO `auth_permission` VALUES (117, 'Can view Note', 29, 'view_note');
INSERT INTO `auth_permission` VALUES (118, 'Can add Disponibilité Enseignant', 30, 'add_disponibiliteenseignant');
INSERT INTO `auth_permission` VALUES (119, 'Can change Disponibilité Enseignant', 30, 'change_disponibiliteenseignant');
INSERT INTO `auth_permission` VALUES (120, 'Can delete Disponibilité Enseignant', 30, 'delete_disponibiliteenseignant');
INSERT INTO `auth_permission` VALUES (121, 'Can view Disponibilité Enseignant', 30, 'view_disponibiliteenseignant');
INSERT INTO `auth_permission` VALUES (122, 'Can add Créneau EDT', 31, 'add_emploidutemps');
INSERT INTO `auth_permission` VALUES (123, 'Can change Créneau EDT', 31, 'change_emploidutemps');
INSERT INTO `auth_permission` VALUES (124, 'Can delete Créneau EDT', 31, 'delete_emploidutemps');
INSERT INTO `auth_permission` VALUES (125, 'Can view Créneau EDT', 31, 'view_emploidutemps');
INSERT INTO `auth_permission` VALUES (126, 'Can add Grille Frais Scolarité', 32, 'add_fraisscolarite');
INSERT INTO `auth_permission` VALUES (127, 'Can change Grille Frais Scolarité', 32, 'change_fraisscolarite');
INSERT INTO `auth_permission` VALUES (128, 'Can delete Grille Frais Scolarité', 32, 'delete_fraisscolarite');
INSERT INTO `auth_permission` VALUES (129, 'Can view Grille Frais Scolarité', 32, 'view_fraisscolarite');
INSERT INTO `auth_permission` VALUES (130, 'Can add Dossier Financier', 33, 'add_dossierfinancier');
INSERT INTO `auth_permission` VALUES (131, 'Can change Dossier Financier', 33, 'change_dossierfinancier');
INSERT INTO `auth_permission` VALUES (132, 'Can delete Dossier Financier', 33, 'delete_dossierfinancier');
INSERT INTO `auth_permission` VALUES (133, 'Can view Dossier Financier', 33, 'view_dossierfinancier');
INSERT INTO `auth_permission` VALUES (134, 'Can add Paiement', 34, 'add_paiement');
INSERT INTO `auth_permission` VALUES (135, 'Can change Paiement', 34, 'change_paiement');
INSERT INTO `auth_permission` VALUES (136, 'Can delete Paiement', 34, 'delete_paiement');
INSERT INTO `auth_permission` VALUES (137, 'Can view Paiement', 34, 'view_paiement');
INSERT INTO `auth_permission` VALUES (138, 'Can add Dépense', 35, 'add_depense');
INSERT INTO `auth_permission` VALUES (139, 'Can change Dépense', 35, 'change_depense');
INSERT INTO `auth_permission` VALUES (140, 'Can delete Dépense', 35, 'delete_depense');
INSERT INTO `auth_permission` VALUES (141, 'Can view Dépense', 35, 'view_depense');
INSERT INTO `auth_permission` VALUES (142, 'Can add Bulletin', 36, 'add_bulletin');
INSERT INTO `auth_permission` VALUES (143, 'Can change Bulletin', 36, 'change_bulletin');
INSERT INTO `auth_permission` VALUES (144, 'Can delete Bulletin', 36, 'delete_bulletin');
INSERT INTO `auth_permission` VALUES (145, 'Can view Bulletin', 36, 'view_bulletin');
INSERT INTO `auth_permission` VALUES (146, 'Can add PV Jury', 37, 'add_pvjury');
INSERT INTO `auth_permission` VALUES (147, 'Can change PV Jury', 37, 'change_pvjury');
INSERT INTO `auth_permission` VALUES (148, 'Can delete PV Jury', 37, 'delete_pvjury');
INSERT INTO `auth_permission` VALUES (149, 'Can view PV Jury', 37, 'view_pvjury');
INSERT INTO `auth_permission` VALUES (150, 'Can add Document', 38, 'add_document');
INSERT INTO `auth_permission` VALUES (151, 'Can change Document', 38, 'change_document');
INSERT INTO `auth_permission` VALUES (152, 'Can delete Document', 38, 'delete_document');
INSERT INTO `auth_permission` VALUES (153, 'Can view Document', 38, 'view_document');
INSERT INTO `auth_permission` VALUES (154, 'Can add Téléchargement', 39, 'add_telechargement');
INSERT INTO `auth_permission` VALUES (155, 'Can change Téléchargement', 39, 'change_telechargement');
INSERT INTO `auth_permission` VALUES (156, 'Can delete Téléchargement', 39, 'delete_telechargement');
INSERT INTO `auth_permission` VALUES (157, 'Can view Téléchargement', 39, 'view_telechargement');
INSERT INTO `auth_permission` VALUES (158, 'Can add Notification', 40, 'add_notification');
INSERT INTO `auth_permission` VALUES (159, 'Can change Notification', 40, 'change_notification');
INSERT INTO `auth_permission` VALUES (160, 'Can delete Notification', 40, 'delete_notification');
INSERT INTO `auth_permission` VALUES (161, 'Can view Notification', 40, 'view_notification');
INSERT INTO `auth_permission` VALUES (162, 'Can add Log Audit', 41, 'add_auditlog');
INSERT INTO `auth_permission` VALUES (163, 'Can change Log Audit', 41, 'change_auditlog');
INSERT INTO `auth_permission` VALUES (164, 'Can delete Log Audit', 41, 'delete_auditlog');
INSERT INTO `auth_permission` VALUES (165, 'Can view Log Audit', 41, 'view_auditlog');

-- ----------------------------
-- Table structure for core_anneeacademique
-- ----------------------------
DROP TABLE IF EXISTS `core_anneeacademique`;
CREATE TABLE `core_anneeacademique`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `libelle` varchar(9) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_debut` date NOT NULL,
  `date_fin` date NOT NULL,
  `semestre_actuel` int NOT NULL,
  `est_active` tinyint(1) NOT NULL,
  `est_cloturee` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `core_anneeacademique_campus_id_libelle_6e42897c_uniq`(`campus_id` ASC, `libelle` ASC) USING BTREE,
  INDEX `core_anneeacademique_cree_par_id_79d3feef_fk_users_uti`(`cree_par_id` ASC) USING BTREE,
  INDEX `core_anneea_campus__808e92_idx`(`campus_id` ASC, `est_active` ASC) USING BTREE,
  CONSTRAINT `core_anneeacademique_campus_id_d8a0f422_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `core_anneeacademique_cree_par_id_79d3feef_fk_users_uti` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of core_anneeacademique
-- ----------------------------
INSERT INTO `core_anneeacademique` VALUES ('107de83ae4cb44cba675f8f98c565ec2', '2025-2026', '2025-09-01', '2026-07-31', 1, 1, 0, '2026-04-27 03:44:18.435000', NULL, '40ff3da33e294bca81f0579b3e8f5f9b');

-- ----------------------------
-- Table structure for core_campus
-- ----------------------------
DROP TABLE IF EXISTS `core_campus`;
CREATE TABLE `core_campus`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ville` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `telephone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_contact` varchar(254) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `logo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `est_actif` tinyint(1) NOT NULL,
  `config_locale` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `directeur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `code`(`code` ASC) USING BTREE,
  INDEX `core_campus_cree_par_id_c0e472b7_fk_users_utilisateur_id`(`cree_par_id` ASC) USING BTREE,
  INDEX `core_campus_directeur_id_b58a5033_fk_users_utilisateur_id`(`directeur_id` ASC) USING BTREE,
  INDEX `core_campus_code_f4f287_idx`(`code` ASC) USING BTREE,
  INDEX `core_campus_est_act_a9f154_idx`(`est_actif` ASC) USING BTREE,
  CONSTRAINT `core_campus_cree_par_id_c0e472b7_fk_users_utilisateur_id` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `core_campus_directeur_id_b58a5033_fk_users_utilisateur_id` FOREIGN KEY (`directeur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of core_campus
-- ----------------------------
INSERT INTO `core_campus` VALUES ('40ff3da33e294bca81f0579b3e8f5f9b', 'BOUAKE', 'Campus Bouake', 'Bouake', '', '', '', '', 1, '{}', '2026-04-27 03:44:18.420000', '2026-04-27 03:44:18.420000', NULL, NULL);
INSERT INTO `core_campus` VALUES ('4a35dfbd1355432794a818d989813c53', 'PLATEAU', 'Campus Plateau', 'Abidjan', '', '', '', '', 1, '{}', '2026-04-27 03:44:18.409000', '2026-04-27 03:44:18.409000', NULL, NULL);
INSERT INTO `core_campus` VALUES ('63acda8ed97d449da852ef667db5e389', 'YOPOUGON', 'Campus Yopougon', 'Abidjan', '', '', '', '', 1, '{}', '2026-04-27 03:44:18.415000', '2026-04-27 03:44:18.415000', NULL, NULL);

-- ----------------------------
-- Table structure for core_salle
-- ----------------------------
DROP TABLE IF EXISTS `core_salle`;
CREATE TABLE `core_salle`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code_salle` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom_salle` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `batiment` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `capacite` int UNSIGNED NOT NULL,
  `type_salle` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `equipements` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `est_active` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `core_salle_campus_id_code_salle_2d7e94e1_uniq`(`campus_id` ASC, `code_salle` ASC) USING BTREE,
  INDEX `core_salle_campus__717096_idx`(`campus_id` ASC, `type_salle` ASC) USING BTREE,
  INDEX `core_salle_campus__0f0594_idx`(`campus_id` ASC, `est_active` ASC) USING BTREE,
  CONSTRAINT `core_salle_campus_id_21a4d712_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of core_salle
-- ----------------------------

-- ----------------------------
-- Table structure for credits_creditcapitalise
-- ----------------------------
DROP TABLE IF EXISTS `credits_creditcapitalise`;
CREATE TABLE `credits_creditcapitalise`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `note_acquisition` decimal(5, 2) NOT NULL,
  `credits` int UNSIGNED NOT NULL,
  `code_ue` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `intitule_ue` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_acquisition` datetime(6) NOT NULL,
  `annee_acquisition_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ecue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `credits_creditcapitalise_etudiant_id_ecue_id_f849bf19_uniq`(`etudiant_id` ASC, `ecue_id` ASC) USING BTREE,
  INDEX `credits_creditcapita_annee_acquisition_id_2264d0cb_fk_core_anne`(`annee_acquisition_id` ASC) USING BTREE,
  INDEX `credits_creditcapitalise_ecue_id_3cbe31ec_fk_maquettes_ecue_id`(`ecue_id` ASC) USING BTREE,
  CONSTRAINT `credits_creditcapita_annee_acquisition_id_2264d0cb_fk_core_anne` FOREIGN KEY (`annee_acquisition_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_creditcapita_etudiant_id_3a60b709_fk_users_uti` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_creditcapitalise_ecue_id_3cbe31ec_fk_maquettes_ecue_id` FOREIGN KEY (`ecue_id`) REFERENCES `maquettes_ecue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_creditcapitalise
-- ----------------------------

-- ----------------------------
-- Table structure for credits_dettepedagogique
-- ----------------------------
DROP TABLE IF EXISTS `credits_dettepedagogique`;
CREATE TABLE `credits_dettepedagogique`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `note_echec` decimal(5, 2) NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_reglement` datetime(6) NULL DEFAULT NULL,
  `annee_echec_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `credit_capitalise_reglement_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `ecue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `credits_dettepedagog_annee_echec_id_35c1267c_fk_core_anne`(`annee_echec_id` ASC) USING BTREE,
  INDEX `credits_dettepedagog_credit_capitalise_re_542bf68c_fk_credits_c`(`credit_capitalise_reglement_id` ASC) USING BTREE,
  INDEX `credits_dettepedagogique_ecue_id_d3a674d9_fk_maquettes_ecue_id`(`ecue_id` ASC) USING BTREE,
  INDEX `credits_det_etudian_6993d2_idx`(`etudiant_id` ASC, `statut` ASC) USING BTREE,
  CONSTRAINT `credits_dettepedagog_annee_echec_id_35c1267c_fk_core_anne` FOREIGN KEY (`annee_echec_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dettepedagog_credit_capitalise_re_542bf68c_fk_credits_c` FOREIGN KEY (`credit_capitalise_reglement_id`) REFERENCES `credits_creditcapitalise` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dettepedagog_etudiant_id_137fed9b_fk_users_uti` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dettepedagogique_ecue_id_d3a674d9_fk_maquettes_ecue_id` FOREIGN KEY (`ecue_id`) REFERENCES `maquettes_ecue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_dettepedagogique
-- ----------------------------

-- ----------------------------
-- Table structure for credits_dossieracademique
-- ----------------------------
DROP TABLE IF EXISTS `credits_dossieracademique`;
CREATE TABLE `credits_dossieracademique`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `credits_total_s1` int UNSIGNED NOT NULL,
  `credits_acquis_s1` int UNSIGNED NOT NULL,
  `moyenne_s1` decimal(5, 2) NULL DEFAULT NULL,
  `s1_valide` tinyint(1) NOT NULL,
  `credits_total_s2` int UNSIGNED NOT NULL,
  `credits_acquis_s2` int UNSIGNED NOT NULL,
  `moyenne_s2` decimal(5, 2) NULL DEFAULT NULL,
  `s2_valide` tinyint(1) NOT NULL,
  `moyenne_annuelle` decimal(5, 2) NULL DEFAULT NULL,
  `total_credits_valides` int UNSIGNED NOT NULL,
  `total_credits_requis` int UNSIGNED NOT NULL,
  `decision` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `mention` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `rang` int UNSIGNED NULL DEFAULT NULL,
  `effectif_promotion` int UNSIGNED NULL DEFAULT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_cloture` datetime(6) NULL DEFAULT NULL,
  `date_creation` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `dossier_suivant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `maquette_campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `credits_dossieracademiqu_etudiant_id_annee_academ_dfa74a88_uniq`(`etudiant_id` ASC, `annee_academique_id` ASC) USING BTREE,
  UNIQUE INDEX `dossier_suivant_id`(`dossier_suivant_id` ASC) USING BTREE,
  INDEX `credits_dossieracade_annee_academique_id_ef654d36_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `credits_dossieracade_maquette_campus_id_21eb438d_fk_maquettes`(`maquette_campus_id` ASC) USING BTREE,
  INDEX `credits_dos_etudian_3ff7c9_idx`(`etudiant_id` ASC, `statut` ASC) USING BTREE,
  INDEX `credits_dos_decisio_7aab12_idx`(`decision` ASC) USING BTREE,
  CONSTRAINT `credits_dossieracade_annee_academique_id_ef654d36_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dossieracade_dossier_suivant_id_850a4f7e_fk_credits_d` FOREIGN KEY (`dossier_suivant_id`) REFERENCES `credits_dossieracademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dossieracade_etudiant_id_ffe5de8a_fk_users_uti` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_dossieracade_maquette_campus_id_21eb438d_fk_maquettes` FOREIGN KEY (`maquette_campus_id`) REFERENCES `maquettes_maquettecampus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_dossieracademique
-- ----------------------------

-- ----------------------------
-- Table structure for credits_ficheinscription
-- ----------------------------
DROP TABLE IF EXISTS `credits_ficheinscription`;
CREATE TABLE `credits_ficheinscription`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `prenom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_naissance` date NOT NULL,
  `lieu_naissance` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `sexe` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nationalite` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `numero_cni` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `telephone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(254) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ville` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `quartier` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_nom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_prenom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_telephone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_email` varchar(254) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_profession` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_adresse` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tuteur_lien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `serie_bac` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `mention_bac` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `annee_bac` int UNSIGNED NOT NULL,
  `etablissement_bac` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `pays_bac` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `numero_table` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etablissement_precedent` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `filiere_precedente` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau_precedent` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `annee_precedente` varchar(9) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `motif_transfert` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau_entree` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `groupe_sanguin` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `allergies` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `maladies_chroniques` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `traitement_en_cours` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact_urgence_nom` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact_urgence_tel` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `photo_identite` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `copie_bac` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `copie_naissance` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `copie_nationalite` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bulletin_precedent` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `situation_matrimoniale` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nb_enfants` int UNSIGNED NOT NULL,
  `profession_actuelle` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeur` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bourse_demande` tinyint(1) NOT NULL,
  `sport_pratique` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `loisirs` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_validation` datetime(6) NULL DEFAULT NULL,
  `commentaire_scolarite` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `inscription_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `validee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `inscription_id`(`inscription_id` ASC) USING BTREE,
  INDEX `credits_ficheinscription_campus_id_3285c3db_fk_core_campus_id`(`campus_id` ASC) USING BTREE,
  INDEX `credits_ficheinscrip_cree_par_id_7454d87e_fk_users_uti`(`cree_par_id` ASC) USING BTREE,
  INDEX `credits_ficheinscrip_filiere_id_d1794894_fk_academic_`(`filiere_id` ASC) USING BTREE,
  INDEX `credits_ficheinscrip_validee_par_id_c9e67553_fk_users_uti`(`validee_par_id` ASC) USING BTREE,
  CONSTRAINT `credits_ficheinscrip_cree_par_id_7454d87e_fk_users_uti` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_ficheinscrip_filiere_id_d1794894_fk_academic_` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_ficheinscrip_inscription_id_5f7477f8_fk_credits_i` FOREIGN KEY (`inscription_id`) REFERENCES `credits_inscription` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_ficheinscrip_validee_par_id_c9e67553_fk_users_uti` FOREIGN KEY (`validee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_ficheinscription_campus_id_3285c3db_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_ficheinscription
-- ----------------------------

-- ----------------------------
-- Table structure for credits_inscription
-- ----------------------------
DROP TABLE IF EXISTS `credits_inscription`;
CREATE TABLE `credits_inscription`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_inscription` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `montant_scolarite` decimal(10, 2) NOT NULL,
  `montant_paye` decimal(10, 2) NOT NULL,
  `date_inscription` datetime(6) NOT NULL,
  `dossier_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `dossier_precedent_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `inscrit_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `dossier_academique_id`(`dossier_academique_id` ASC) USING BTREE,
  INDEX `credits_inscription_dossier_precedent_id_f0a36bae_fk_credits_d`(`dossier_precedent_id` ASC) USING BTREE,
  INDEX `credits_inscription_etudiant_id_aaf27efb_fk_users_utilisateur_id`(`etudiant_id` ASC) USING BTREE,
  INDEX `credits_inscription_inscrit_par_id_349dc2c9_fk_users_uti`(`inscrit_par_id` ASC) USING BTREE,
  CONSTRAINT `credits_inscription_dossier_academique_i_b042d81e_fk_credits_d` FOREIGN KEY (`dossier_academique_id`) REFERENCES `credits_dossieracademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_inscription_dossier_precedent_id_f0a36bae_fk_credits_d` FOREIGN KEY (`dossier_precedent_id`) REFERENCES `credits_dossieracademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_inscription_etudiant_id_aaf27efb_fk_users_utilisateur_id` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_inscription_inscrit_par_id_349dc2c9_fk_users_uti` FOREIGN KEY (`inscrit_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_inscription
-- ----------------------------

-- ----------------------------
-- Table structure for credits_inscription_credits_capitalises_apportes
-- ----------------------------
DROP TABLE IF EXISTS `credits_inscription_credits_capitalises_apportes`;
CREATE TABLE `credits_inscription_credits_capitalises_apportes`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `inscription_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `creditcapitalise_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `credits_inscription_cred_inscription_id_creditcap_3f184be6_uniq`(`inscription_id` ASC, `creditcapitalise_id` ASC) USING BTREE,
  INDEX `credits_inscription__creditcapitalise_id_44cac32a_fk_credits_c`(`creditcapitalise_id` ASC) USING BTREE,
  CONSTRAINT `credits_inscription__creditcapitalise_id_44cac32a_fk_credits_c` FOREIGN KEY (`creditcapitalise_id`) REFERENCES `credits_creditcapitalise` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_inscription__inscription_id_dc842054_fk_credits_i` FOREIGN KEY (`inscription_id`) REFERENCES `credits_inscription` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_inscription_credits_capitalises_apportes
-- ----------------------------

-- ----------------------------
-- Table structure for credits_inscription_dettes_a_reprendre
-- ----------------------------
DROP TABLE IF EXISTS `credits_inscription_dettes_a_reprendre`;
CREATE TABLE `credits_inscription_dettes_a_reprendre`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `inscription_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `dettepedagogique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `credits_inscription_dett_inscription_id_dettepeda_78cee381_uniq`(`inscription_id` ASC, `dettepedagogique_id` ASC) USING BTREE,
  INDEX `credits_inscription__dettepedagogique_id_166e893a_fk_credits_d`(`dettepedagogique_id` ASC) USING BTREE,
  CONSTRAINT `credits_inscription__dettepedagogique_id_166e893a_fk_credits_d` FOREIGN KEY (`dettepedagogique_id`) REFERENCES `credits_dettepedagogique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `credits_inscription__inscription_id_88e38fb3_fk_credits_i` FOREIGN KEY (`inscription_id`) REFERENCES `credits_inscription` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of credits_inscription_dettes_a_reprendre
-- ----------------------------

-- ----------------------------
-- Table structure for django_admin_log
-- ----------------------------
DROP TABLE IF EXISTS `django_admin_log`;
CREATE TABLE `django_admin_log`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `action_time` datetime(6) NOT NULL,
  `object_id` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL,
  `object_repr` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `action_flag` smallint UNSIGNED NOT NULL,
  `change_message` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_type_id` int NULL DEFAULT NULL,
  `user_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `django_admin_log_content_type_id_c4bce8eb_fk_django_co`(`content_type_id` ASC) USING BTREE,
  INDEX `django_admin_log_user_id_c564eba6_fk_users_utilisateur_id`(`user_id` ASC) USING BTREE,
  CONSTRAINT `django_admin_log_content_type_id_c4bce8eb_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `django_admin_log_user_id_c564eba6_fk_users_utilisateur_id` FOREIGN KEY (`user_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of django_admin_log
-- ----------------------------

-- ----------------------------
-- Table structure for django_content_type
-- ----------------------------
DROP TABLE IF EXISTS `django_content_type`;
CREATE TABLE `django_content_type`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `app_label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `django_content_type_app_label_model_76bd3d3b_uniq`(`app_label` ASC, `model` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 42 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of django_content_type
-- ----------------------------
INSERT INTO `django_content_type` VALUES (27, 'academic', 'filiere');
INSERT INTO `django_content_type` VALUES (28, 'academic', 'niveauetude');
INSERT INTO `django_content_type` VALUES (1, 'admin', 'logentry');
INSERT INTO `django_content_type` VALUES (41, 'audit', 'auditlog');
INSERT INTO `django_content_type` VALUES (3, 'auth', 'group');
INSERT INTO `django_content_type` VALUES (2, 'auth', 'permission');
INSERT INTO `django_content_type` VALUES (4, 'contenttypes', 'contenttype');
INSERT INTO `django_content_type` VALUES (8, 'core', 'anneeacademique');
INSERT INTO `django_content_type` VALUES (9, 'core', 'campus');
INSERT INTO `django_content_type` VALUES (10, 'core', 'salle');
INSERT INTO `django_content_type` VALUES (25, 'credits', 'creditcapitalise');
INSERT INTO `django_content_type` VALUES (22, 'credits', 'dettepedagogique');
INSERT INTO `django_content_type` VALUES (23, 'credits', 'dossieracademique');
INSERT INTO `django_content_type` VALUES (26, 'credits', 'ficheinscription');
INSERT INTO `django_content_type` VALUES (24, 'credits', 'inscription');
INSERT INTO `django_content_type` VALUES (35, 'finance', 'depense');
INSERT INTO `django_content_type` VALUES (33, 'finance', 'dossierfinancier');
INSERT INTO `django_content_type` VALUES (32, 'finance', 'fraisscolarite');
INSERT INTO `django_content_type` VALUES (34, 'finance', 'paiement');
INSERT INTO `django_content_type` VALUES (38, 'library', 'document');
INSERT INTO `django_content_type` VALUES (39, 'library', 'telechargement');
INSERT INTO `django_content_type` VALUES (16, 'maquettes', 'ecue');
INSERT INTO `django_content_type` VALUES (17, 'maquettes', 'ecuemaquette');
INSERT INTO `django_content_type` VALUES (18, 'maquettes', 'maquettecampus');
INSERT INTO `django_content_type` VALUES (19, 'maquettes', 'maquetteinstitutionnelle');
INSERT INTO `django_content_type` VALUES (20, 'maquettes', 'ue');
INSERT INTO `django_content_type` VALUES (21, 'maquettes', 'uemaquette');
INSERT INTO `django_content_type` VALUES (29, 'notes', 'note');
INSERT INTO `django_content_type` VALUES (40, 'notifications', 'notification');
INSERT INTO `django_content_type` VALUES (36, 'reporting', 'bulletin');
INSERT INTO `django_content_type` VALUES (37, 'reporting', 'pvjury');
INSERT INTO `django_content_type` VALUES (30, 'scheduling', 'disponibiliteenseignant');
INSERT INTO `django_content_type` VALUES (31, 'scheduling', 'emploidutemps');
INSERT INTO `django_content_type` VALUES (5, 'sessions', 'session');
INSERT INTO `django_content_type` VALUES (6, 'token_blacklist', 'blacklistedtoken');
INSERT INTO `django_content_type` VALUES (7, 'token_blacklist', 'outstandingtoken');
INSERT INTO `django_content_type` VALUES (12, 'users', 'enseignantprofile');
INSERT INTO `django_content_type` VALUES (13, 'users', 'etudiantprofile');
INSERT INTO `django_content_type` VALUES (14, 'users', 'lienparentetudiant');
INSERT INTO `django_content_type` VALUES (15, 'users', 'parrainage');
INSERT INTO `django_content_type` VALUES (11, 'users', 'utilisateur');

-- ----------------------------
-- Table structure for django_migrations
-- ----------------------------
DROP TABLE IF EXISTS `django_migrations`;
CREATE TABLE `django_migrations`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `app` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `applied` datetime(6) NOT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 66 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of django_migrations
-- ----------------------------
INSERT INTO `django_migrations` VALUES (1, 'core', '0001_initial', '2026-05-26 10:23:03.672073');
INSERT INTO `django_migrations` VALUES (2, 'contenttypes', '0001_initial', '2026-05-26 10:23:03.723415');
INSERT INTO `django_migrations` VALUES (3, 'contenttypes', '0002_remove_content_type_name', '2026-05-26 10:23:03.784022');
INSERT INTO `django_migrations` VALUES (4, 'auth', '0001_initial', '2026-05-26 10:23:04.028265');
INSERT INTO `django_migrations` VALUES (5, 'auth', '0002_alter_permission_name_max_length', '2026-05-26 10:23:04.067389');
INSERT INTO `django_migrations` VALUES (6, 'auth', '0003_alter_user_email_max_length', '2026-05-26 10:23:04.072389');
INSERT INTO `django_migrations` VALUES (7, 'auth', '0004_alter_user_username_opts', '2026-05-26 10:23:04.080390');
INSERT INTO `django_migrations` VALUES (8, 'auth', '0005_alter_user_last_login_null', '2026-05-26 10:23:04.087046');
INSERT INTO `django_migrations` VALUES (9, 'auth', '0006_require_contenttypes_0002', '2026-05-26 10:23:04.088045');
INSERT INTO `django_migrations` VALUES (10, 'auth', '0007_alter_validators_add_error_messages', '2026-05-26 10:23:04.093046');
INSERT INTO `django_migrations` VALUES (11, 'auth', '0008_alter_user_username_max_length', '2026-05-26 10:23:04.101049');
INSERT INTO `django_migrations` VALUES (12, 'auth', '0009_alter_user_last_name_max_length', '2026-05-26 10:23:04.107045');
INSERT INTO `django_migrations` VALUES (13, 'auth', '0010_alter_group_name_max_length', '2026-05-26 10:23:04.117683');
INSERT INTO `django_migrations` VALUES (14, 'auth', '0011_update_proxy_permissions', '2026-05-26 10:23:04.126691');
INSERT INTO `django_migrations` VALUES (15, 'auth', '0012_alter_user_first_name_max_length', '2026-05-26 10:23:04.135684');
INSERT INTO `django_migrations` VALUES (16, 'academic', '0001_initial', '2026-05-26 10:23:04.166291');
INSERT INTO `django_migrations` VALUES (17, 'academic', '0002_initial', '2026-05-26 10:23:04.289980');
INSERT INTO `django_migrations` VALUES (18, 'users', '0001_initial', '2026-05-26 10:23:05.146370');
INSERT INTO `django_migrations` VALUES (19, 'core', '0002_initial', '2026-05-26 10:23:05.601980');
INSERT INTO `django_migrations` VALUES (20, 'academic', '0003_niveauetude_alter_filiere_options_and_more', '2026-05-26 10:23:05.905125');
INSERT INTO `django_migrations` VALUES (21, 'academic', '0004_filiere_frais_scolarite_annuel', '2026-05-26 10:23:05.929177');
INSERT INTO `django_migrations` VALUES (22, 'admin', '0001_initial', '2026-05-26 10:23:06.061886');
INSERT INTO `django_migrations` VALUES (23, 'admin', '0002_logentry_remove_auto_add', '2026-05-26 10:23:06.077097');
INSERT INTO `django_migrations` VALUES (24, 'admin', '0003_logentry_add_action_flag_choices', '2026-05-26 10:23:06.091451');
INSERT INTO `django_migrations` VALUES (25, 'audit', '0001_initial', '2026-05-26 10:23:06.182113');
INSERT INTO `django_migrations` VALUES (26, 'maquettes', '0001_initial', '2026-05-26 10:23:06.309207');
INSERT INTO `django_migrations` VALUES (27, 'credits', '0001_initial', '2026-05-26 10:23:06.438909');
INSERT INTO `django_migrations` VALUES (28, 'credits', '0002_initial', '2026-05-26 10:23:06.497246');
INSERT INTO `django_migrations` VALUES (29, 'credits', '0003_initial', '2026-05-26 10:23:07.789131');
INSERT INTO `django_migrations` VALUES (30, 'credits', '0004_alter_dossieracademique_total_credits_requis_default', '2026-05-26 10:23:07.807035');
INSERT INTO `django_migrations` VALUES (31, 'credits', '0005_ficheinscription', '2026-05-26 10:23:08.104261');
INSERT INTO `django_migrations` VALUES (32, 'finance', '0001_initial', '2026-05-26 10:23:08.774940');
INSERT INTO `django_migrations` VALUES (33, 'finance', '0002_remove_encaisse_par_limit', '2026-05-26 10:23:08.807544');
INSERT INTO `django_migrations` VALUES (34, 'finance', '0003_depense', '2026-05-26 10:23:09.109430');
INSERT INTO `django_migrations` VALUES (35, 'finance', '0004_paiement_objet_versement', '2026-05-26 10:23:09.144697');
INSERT INTO `django_migrations` VALUES (36, 'maquettes', '0002_initial', '2026-05-26 10:23:10.421856');
INSERT INTO `django_migrations` VALUES (37, 'library', '0001_initial', '2026-05-26 10:23:10.887975');
INSERT INTO `django_migrations` VALUES (38, 'library', '0002_document_pdf_conversion', '2026-05-26 10:23:10.955709');
INSERT INTO `django_migrations` VALUES (39, 'maquettes', '0003_change_niveau_to_fk', '2026-05-26 10:23:13.208722');
INSERT INTO `django_migrations` VALUES (40, 'maquettes', '0004_alter_maquetteinstitutionnelle_niveau', '2026-05-26 10:23:13.480122');
INSERT INTO `django_migrations` VALUES (41, 'notes', '0001_initial', '2026-05-26 10:23:13.613953');
INSERT INTO `django_migrations` VALUES (42, 'notes', '0002_initial', '2026-05-26 10:23:13.963065');
INSERT INTO `django_migrations` VALUES (43, 'notes', '0003_alter_note_statut', '2026-05-26 10:23:13.992437');
INSERT INTO `django_migrations` VALUES (44, 'notifications', '0001_initial', '2026-05-26 10:23:14.096325');
INSERT INTO `django_migrations` VALUES (45, 'reporting', '0001_initial', '2026-05-26 10:23:14.509026');
INSERT INTO `django_migrations` VALUES (46, 'reporting', '0002_bulletin_date_validation_bulletin_validee_par_and_more', '2026-05-26 10:23:14.647140');
INSERT INTO `django_migrations` VALUES (47, 'scheduling', '0001_initial', '2026-05-26 10:23:15.079452');
INSERT INTO `django_migrations` VALUES (48, 'scheduling', '0002_alter_disponibiliteenseignant_jour_and_more', '2026-05-26 10:23:15.255568');
INSERT INTO `django_migrations` VALUES (49, 'scheduling', '0003_emploidutemps_statut_and_more', '2026-05-26 10:23:15.516988');
INSERT INTO `django_migrations` VALUES (50, 'sessions', '0001_initial', '2026-05-26 10:23:15.550826');
INSERT INTO `django_migrations` VALUES (51, 'token_blacklist', '0001_initial', '2026-05-26 10:23:15.778856');
INSERT INTO `django_migrations` VALUES (52, 'token_blacklist', '0002_outstandingtoken_jti_hex', '2026-05-26 10:23:15.817091');
INSERT INTO `django_migrations` VALUES (53, 'token_blacklist', '0003_auto_20171017_2007', '2026-05-26 10:23:15.865008');
INSERT INTO `django_migrations` VALUES (54, 'token_blacklist', '0004_auto_20171017_2013', '2026-05-26 10:23:15.931394');
INSERT INTO `django_migrations` VALUES (55, 'token_blacklist', '0005_remove_outstandingtoken_jti', '2026-05-26 10:23:15.991438');
INSERT INTO `django_migrations` VALUES (56, 'token_blacklist', '0006_auto_20171017_2113', '2026-05-26 10:23:16.094615');
INSERT INTO `django_migrations` VALUES (57, 'token_blacklist', '0007_auto_20171017_2214', '2026-05-26 10:23:16.441340');
INSERT INTO `django_migrations` VALUES (58, 'token_blacklist', '0008_migrate_to_bigautofield', '2026-05-26 10:23:16.738978');
INSERT INTO `django_migrations` VALUES (59, 'token_blacklist', '0010_fix_migrate_to_bigautofield', '2026-05-26 10:23:16.780719');
INSERT INTO `django_migrations` VALUES (60, 'token_blacklist', '0011_linearizes_history', '2026-05-26 10:23:16.782719');
INSERT INTO `django_migrations` VALUES (61, 'token_blacklist', '0012_alter_outstandingtoken_user', '2026-05-26 10:23:16.822287');
INSERT INTO `django_migrations` VALUES (62, 'token_blacklist', '0013_alter_blacklistedtoken_options_and_more', '2026-05-26 10:23:16.867344');
INSERT INTO `django_migrations` VALUES (63, 'users', '0002_parrainage', '2026-05-26 10:23:17.118754');
INSERT INTO `django_migrations` VALUES (64, 'users', '0003_alter_etudiantprofile_niveau_actuel', '2026-05-26 10:23:17.305788');
INSERT INTO `django_migrations` VALUES (65, 'users', '0004_lienparent_contact', '2026-05-26 10:23:17.357628');

-- ----------------------------
-- Table structure for django_session
-- ----------------------------
DROP TABLE IF EXISTS `django_session`;
CREATE TABLE `django_session`  (
  `session_key` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `session_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `expire_date` datetime(6) NOT NULL,
  PRIMARY KEY (`session_key`) USING BTREE,
  INDEX `django_session_expire_date_a5c62663`(`expire_date` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of django_session
-- ----------------------------

-- ----------------------------
-- Table structure for finance_depense
-- ----------------------------
DROP TABLE IF EXISTS `finance_depense`;
CREATE TABLE `finance_depense`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `libelle` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `montant` decimal(12, 2) NOT NULL,
  `categorie` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_depense` date NOT NULL,
  `note` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `enregistre_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `finance_dep_campus_date_idx`(`campus_id` ASC, `date_depense` ASC) USING BTREE,
  INDEX `finance_dep_annee_idx`(`annee_academique_id` ASC) USING BTREE,
  INDEX `finance_depense_enregistre_par_id_dc93d2d7_fk_users_uti`(`enregistre_par_id` ASC) USING BTREE,
  CONSTRAINT `finance_depense_annee_academique_id_9362ad63_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_depense_campus_id_90389f29_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_depense_enregistre_par_id_dc93d2d7_fk_users_uti` FOREIGN KEY (`enregistre_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of finance_depense
-- ----------------------------

-- ----------------------------
-- Table structure for finance_dossierfinancier
-- ----------------------------
DROP TABLE IF EXISTS `finance_dossierfinancier`;
CREATE TABLE `finance_dossierfinancier`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `montant_du` decimal(12, 2) NOT NULL,
  `montant_paye` decimal(12, 2) NOT NULL,
  `statut` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_exonere` tinyint(1) NOT NULL,
  `motif_exoneration` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `exonere_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `frais_scolarite_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `finance_dossierfinancier_etudiant_id_annee_academ_d8702ef9_uniq`(`etudiant_id` ASC, `annee_academique_id` ASC) USING BTREE,
  INDEX `finance_dos_statut_d381b7_idx`(`statut` ASC, `annee_academique_id` ASC) USING BTREE,
  INDEX `finance_dossierfinan_annee_academique_id_d0e32a82_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `finance_dossierfinan_exonere_par_id_92228298_fk_users_uti`(`exonere_par_id` ASC) USING BTREE,
  INDEX `finance_dossierfinan_frais_scolarite_id_6553b641_fk_finance_f`(`frais_scolarite_id` ASC) USING BTREE,
  CONSTRAINT `finance_dossierfinan_annee_academique_id_d0e32a82_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_dossierfinan_etudiant_id_acb47465_fk_users_uti` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_dossierfinan_exonere_par_id_92228298_fk_users_uti` FOREIGN KEY (`exonere_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_dossierfinan_frais_scolarite_id_6553b641_fk_finance_f` FOREIGN KEY (`frais_scolarite_id`) REFERENCES `finance_fraisscolarite` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of finance_dossierfinancier
-- ----------------------------

-- ----------------------------
-- Table structure for finance_fraisscolarite
-- ----------------------------
DROP TABLE IF EXISTS `finance_fraisscolarite`;
CREATE TABLE `finance_fraisscolarite`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `montant_total` decimal(12, 2) NOT NULL,
  `montant_inscription` decimal(12, 2) NOT NULL,
  `nb_tranches` int UNSIGNED NOT NULL,
  `est_active` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `validee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `finance_fraisscolarite_campus_id_filiere_id_ann_fab3ceff_uniq`(`campus_id` ASC, `filiere_id` ASC, `annee_academique_id` ASC, `niveau` ASC) USING BTREE,
  INDEX `finance_fraisscolari_annee_academique_id_c3b81c80_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `finance_fraisscolari_filiere_id_18628d5d_fk_academic_`(`filiere_id` ASC) USING BTREE,
  INDEX `finance_fraisscolari_validee_par_id_25649e3c_fk_users_uti`(`validee_par_id` ASC) USING BTREE,
  CONSTRAINT `finance_fraisscolari_annee_academique_id_c3b81c80_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_fraisscolari_filiere_id_18628d5d_fk_academic_` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_fraisscolari_validee_par_id_25649e3c_fk_users_uti` FOREIGN KEY (`validee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_fraisscolarite_campus_id_7a82b2e5_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of finance_fraisscolarite
-- ----------------------------

-- ----------------------------
-- Table structure for finance_paiement
-- ----------------------------
DROP TABLE IF EXISTS `finance_paiement`;
CREATE TABLE `finance_paiement`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `numero_recu` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `montant` decimal(12, 2) NOT NULL,
  `mode_paiement` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference_transaction` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_paiement` datetime(6) NOT NULL,
  `commentaire` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `recu_pdf` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `dossier_financier_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `encaisse_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `objet_versement` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `numero_recu`(`numero_recu` ASC) USING BTREE,
  INDEX `finance_pai_dossier_05ffe3_idx`(`dossier_financier_id` ASC, `date_paiement` ASC) USING BTREE,
  INDEX `finance_paiement_encaisse_par_id_385f072b_fk_users_uti`(`encaisse_par_id` ASC) USING BTREE,
  CONSTRAINT `finance_paiement_dossier_financier_id_498408b5_fk_finance_d` FOREIGN KEY (`dossier_financier_id`) REFERENCES `finance_dossierfinancier` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `finance_paiement_encaisse_par_id_385f072b_fk_users_uti` FOREIGN KEY (`encaisse_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of finance_paiement
-- ----------------------------

-- ----------------------------
-- Table structure for library_document
-- ----------------------------
DROP TABLE IF EXISTS `library_document`;
CREATE TABLE `library_document`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `titre` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_document` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `fichier` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `taille_fichier` int UNSIGNED NOT NULL,
  `format_fichier` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `acces` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `prix` decimal(8, 2) NOT NULL,
  `nb_telechargements` int UNSIGNED NOT NULL,
  `est_publie` tinyint(1) NOT NULL,
  `date_upload` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `ecue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `uploade_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `fichier_pdf` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `conversion_status` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `library_doc_filiere_0cab19_idx`(`filiere_id` ASC, `niveau` ASC, `type_document` ASC) USING BTREE,
  INDEX `library_doc_est_pub_3ac79f_idx`(`est_publie` ASC) USING BTREE,
  INDEX `library_document_annee_academique_id_37fe4b2c_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `library_document_ecue_id_eeb5cdcd_fk_maquettes_ecue_id`(`ecue_id` ASC) USING BTREE,
  INDEX `library_document_uploade_par_id_ee716f13_fk_users_utilisateur_id`(`uploade_par_id` ASC) USING BTREE,
  CONSTRAINT `library_document_annee_academique_id_37fe4b2c_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `library_document_ecue_id_eeb5cdcd_fk_maquettes_ecue_id` FOREIGN KEY (`ecue_id`) REFERENCES `maquettes_ecue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `library_document_filiere_id_4109bdc1_fk_academic_filiere_id` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `library_document_uploade_par_id_ee716f13_fk_users_utilisateur_id` FOREIGN KEY (`uploade_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of library_document
-- ----------------------------

-- ----------------------------
-- Table structure for library_telechargement
-- ----------------------------
DROP TABLE IF EXISTS `library_telechargement`;
CREATE TABLE `library_telechargement`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_telechargement` datetime(6) NOT NULL,
  `ip_address` char(39) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `document_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `library_telechargeme_document_id_a91ff1f7_fk_library_d`(`document_id` ASC) USING BTREE,
  INDEX `library_telechargeme_utilisateur_id_8bd38280_fk_users_uti`(`utilisateur_id` ASC) USING BTREE,
  CONSTRAINT `library_telechargeme_document_id_a91ff1f7_fk_library_d` FOREIGN KEY (`document_id`) REFERENCES `library_document` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `library_telechargeme_utilisateur_id_8bd38280_fk_users_uti` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of library_telechargement
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_ecue
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_ecue`;
CREATE TABLE `maquettes_ecue`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `credits` int UNSIGNED NOT NULL,
  `heures_cm_effectif` int UNSIGNED NULL DEFAULT NULL,
  `heures_td_effectif` int UNSIGNED NULL DEFAULT NULL,
  `heures_tp_effectif` int UNSIGNED NULL DEFAULT NULL,
  `enseignant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `ecue_maquette_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `maquettes_ecue_enseignant_id_e0072b18_fk_users_utilisateur_id`(`enseignant_id` ASC) USING BTREE,
  INDEX `maquettes_ecue_ecue_maquette_id_1567fdc9_fk_maquettes`(`ecue_maquette_id` ASC) USING BTREE,
  INDEX `maquettes_ecue_ue_id_e85076c5_fk_maquettes_ue_id`(`ue_id` ASC) USING BTREE,
  CONSTRAINT `maquettes_ecue_ecue_maquette_id_1567fdc9_fk_maquettes` FOREIGN KEY (`ecue_maquette_id`) REFERENCES `maquettes_ecuemaquette` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_ecue_enseignant_id_e0072b18_fk_users_utilisateur_id` FOREIGN KEY (`enseignant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_ecue_ue_id_e85076c5_fk_maquettes_ue_id` FOREIGN KEY (`ue_id`) REFERENCES `maquettes_ue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_ecue
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_ecuemaquette
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_ecuemaquette`;
CREATE TABLE `maquettes_ecuemaquette`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code_ecue` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `intitule` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `credits` int UNSIGNED NOT NULL,
  `heures_cm` int UNSIGNED NOT NULL,
  `heures_td` int UNSIGNED NOT NULL,
  `heures_tp` int UNSIGNED NOT NULL,
  `ordre_affichage` int UNSIGNED NOT NULL,
  `ue_maquette_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `maquettes_ecuemaquet_ue_maquette_id_4da78797_fk_maquettes`(`ue_maquette_id` ASC) USING BTREE,
  CONSTRAINT `maquettes_ecuemaquet_ue_maquette_id_4da78797_fk_maquettes` FOREIGN KEY (`ue_maquette_id`) REFERENCES `maquettes_uemaquette` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_ecuemaquette
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_maquettecampus
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_maquettecampus`;
CREATE TABLE `maquettes_maquettecampus`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_activation` datetime(6) NULL DEFAULT NULL,
  `date_creation` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `creee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `maquette_institutionnelle_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `maquettes_maquettecampus_campus_id_annee_academiq_55591f2a_uniq`(`campus_id` ASC, `annee_academique_id` ASC, `maquette_institutionnelle_id` ASC) USING BTREE,
  INDEX `maquettes_maquetteca_annee_academique_id_fb98bcf4_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `maquettes_maquetteca_creee_par_id_8b9ed3e9_fk_users_uti`(`creee_par_id` ASC) USING BTREE,
  INDEX `maquettes_maquetteca_maquette_institution_924a90e5_fk_maquettes`(`maquette_institutionnelle_id` ASC) USING BTREE,
  CONSTRAINT `maquettes_maquetteca_annee_academique_id_fb98bcf4_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_maquetteca_creee_par_id_8b9ed3e9_fk_users_uti` FOREIGN KEY (`creee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_maquetteca_maquette_institution_924a90e5_fk_maquettes` FOREIGN KEY (`maquette_institutionnelle_id`) REFERENCES `maquettes_maquetteinstitutionnelle` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_maquettecampus_campus_id_13853c7c_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_maquettecampus
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_maquetteinstitutionnelle
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_maquetteinstitutionnelle`;
CREATE TABLE `maquettes_maquetteinstitutionnelle`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `grade` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `version` int UNSIGNED NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_publication` datetime(6) NULL DEFAULT NULL,
  `creee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `code`(`code` ASC) USING BTREE,
  UNIQUE INDEX `maquettes_maquetteinstit_filiere_id_niveau_id_ver_0736c3fd_uniq`(`filiere_id` ASC, `niveau_id` ASC, `version` ASC) USING BTREE,
  INDEX `maquettes_maquettein_creee_par_id_c8fd8143_fk_users_uti`(`creee_par_id` ASC) USING BTREE,
  INDEX `maquettes_m_statut_c4a157_idx`(`statut` ASC, `filiere_id` ASC) USING BTREE,
  INDEX `maquettes_maquetteinstitutionnelle_filiere_id_95a5a73a`(`filiere_id` ASC) USING BTREE,
  INDEX `maquettes_maquettein_niveau_id_0fe0aab0_fk_academic_`(`niveau_id` ASC) USING BTREE,
  CONSTRAINT `maquettes_maquettein_creee_par_id_c8fd8143_fk_users_uti` FOREIGN KEY (`creee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_maquettein_filiere_id_95a5a73a_fk_academic_` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_maquettein_niveau_id_0fe0aab0_fk_academic_` FOREIGN KEY (`niveau_id`) REFERENCES `academic_niveauetude` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_maquetteinstitutionnelle
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_ue
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_ue`;
CREATE TABLE `maquettes_ue`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `credits` int UNSIGNED NOT NULL,
  `coefficient` decimal(4, 2) NOT NULL,
  `enseignant_responsable_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `maquette_campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ue_maquette_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `maquettes_ue_enseignant_responsab_782c27e8_fk_users_uti`(`enseignant_responsable_id` ASC) USING BTREE,
  INDEX `maquettes_ue_maquette_campus_id_6676bd8d_fk_maquettes`(`maquette_campus_id` ASC) USING BTREE,
  INDEX `maquettes_ue_ue_maquette_id_97d788da_fk_maquettes_uemaquette_id`(`ue_maquette_id` ASC) USING BTREE,
  CONSTRAINT `maquettes_ue_enseignant_responsab_782c27e8_fk_users_uti` FOREIGN KEY (`enseignant_responsable_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_ue_maquette_campus_id_6676bd8d_fk_maquettes` FOREIGN KEY (`maquette_campus_id`) REFERENCES `maquettes_maquettecampus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `maquettes_ue_ue_maquette_id_97d788da_fk_maquettes_uemaquette_id` FOREIGN KEY (`ue_maquette_id`) REFERENCES `maquettes_uemaquette` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_ue
-- ----------------------------

-- ----------------------------
-- Table structure for maquettes_uemaquette
-- ----------------------------
DROP TABLE IF EXISTS `maquettes_uemaquette`;
CREATE TABLE `maquettes_uemaquette`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `code_ue` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `intitule` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semestre` int NOT NULL,
  `credits` int UNSIGNED NOT NULL,
  `coefficient` decimal(4, 2) NOT NULL,
  `est_obligatoire` tinyint(1) NOT NULL,
  `ordre_affichage` int UNSIGNED NOT NULL,
  `maquette_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `maquettes_uemaquette_maquette_id_code_ue_9009e81a_uniq`(`maquette_id` ASC, `code_ue` ASC) USING BTREE,
  CONSTRAINT `maquettes_uemaquette_maquette_id_c50002f4_fk_maquettes` FOREIGN KEY (`maquette_id`) REFERENCES `maquettes_maquetteinstitutionnelle` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of maquettes_uemaquette
-- ----------------------------

-- ----------------------------
-- Table structure for notes_note
-- ----------------------------
DROP TABLE IF EXISTS `notes_note`;
CREATE TABLE `notes_note`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `valeur` decimal(5, 2) NOT NULL,
  `type_evaluation` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `coefficient` decimal(3, 2) NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_saisie` datetime(6) NOT NULL,
  `date_soumission` datetime(6) NULL DEFAULT NULL,
  `date_validation` datetime(6) NULL DEFAULT NULL,
  `commentaire` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `dossier_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ecue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `saisie_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `validee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `notes_note_etudiant_id_ecue_id_type_evaluation_71837337_uniq`(`etudiant_id` ASC, `ecue_id` ASC, `type_evaluation` ASC) USING BTREE,
  INDEX `notes_note_dossier_academique_i_ce854b01_fk_credits_d`(`dossier_academique_id` ASC) USING BTREE,
  INDEX `notes_note_ecue_id_e04152f3_fk_maquettes_ecue_id`(`ecue_id` ASC) USING BTREE,
  INDEX `notes_note_saisie_par_id_0065a322_fk_users_utilisateur_id`(`saisie_par_id` ASC) USING BTREE,
  INDEX `notes_note_validee_par_id_02181291_fk_users_utilisateur_id`(`validee_par_id` ASC) USING BTREE,
  CONSTRAINT `notes_note_dossier_academique_i_ce854b01_fk_credits_d` FOREIGN KEY (`dossier_academique_id`) REFERENCES `credits_dossieracademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `notes_note_ecue_id_e04152f3_fk_maquettes_ecue_id` FOREIGN KEY (`ecue_id`) REFERENCES `maquettes_ecue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `notes_note_etudiant_id_6dd377ce_fk_users_utilisateur_id` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `notes_note_saisie_par_id_0065a322_fk_users_utilisateur_id` FOREIGN KEY (`saisie_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `notes_note_validee_par_id_02181291_fk_users_utilisateur_id` FOREIGN KEY (`validee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of notes_note
-- ----------------------------

-- ----------------------------
-- Table structure for notifications_notification
-- ----------------------------
DROP TABLE IF EXISTS `notifications_notification`;
CREATE TABLE `notifications_notification`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_notification` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `titre` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `lien` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_lue` tinyint(1) NOT NULL,
  `date_lecture` datetime(6) NULL DEFAULT NULL,
  `date_creation` datetime(6) NOT NULL,
  `destinataire_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `notificatio_destina_2689bd_idx`(`destinataire_id` ASC, `est_lue` ASC) USING BTREE,
  INDEX `notificatio_destina_d2c771_idx`(`destinataire_id` ASC, `date_creation` ASC) USING BTREE,
  CONSTRAINT `notifications_notifi_destinataire_id_04593f78_fk_users_uti` FOREIGN KEY (`destinataire_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of notifications_notification
-- ----------------------------

-- ----------------------------
-- Table structure for reporting_bulletin
-- ----------------------------
DROP TABLE IF EXISTS `reporting_bulletin`;
CREATE TABLE `reporting_bulletin`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semestre` int NOT NULL,
  `moyenne` decimal(5, 2) NULL DEFAULT NULL,
  `credits_acquis` int UNSIGNED NOT NULL,
  `credits_total` int UNSIGNED NOT NULL,
  `mention` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `rang` int UNSIGNED NULL DEFAULT NULL,
  `effectif` int UNSIGNED NULL DEFAULT NULL,
  `fichier_pdf` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `statut` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_generation` datetime(6) NULL DEFAULT NULL,
  `date_publication` datetime(6) NULL DEFAULT NULL,
  `dossier_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `genere_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `date_validation` datetime(6) NULL DEFAULT NULL,
  `validee_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `reporting_bulletin_etudiant_id_dossier_acad_29e46327_uniq`(`etudiant_id` ASC, `dossier_academique_id` ASC, `semestre` ASC) USING BTREE,
  INDEX `reporting_bulletin_dossier_academique_i_84f60ebb_fk_credits_d`(`dossier_academique_id` ASC) USING BTREE,
  INDEX `reporting_bulletin_genere_par_id_dca75911_fk_users_uti`(`genere_par_id` ASC) USING BTREE,
  INDEX `reporting_bulletin_validee_par_id_7f03384d_fk_users_uti`(`validee_par_id` ASC) USING BTREE,
  CONSTRAINT `reporting_bulletin_dossier_academique_i_84f60ebb_fk_credits_d` FOREIGN KEY (`dossier_academique_id`) REFERENCES `credits_dossieracademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_bulletin_etudiant_id_39b4f398_fk_users_utilisateur_id` FOREIGN KEY (`etudiant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_bulletin_genere_par_id_dca75911_fk_users_uti` FOREIGN KEY (`genere_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_bulletin_validee_par_id_7f03384d_fk_users_uti` FOREIGN KEY (`validee_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of reporting_bulletin
-- ----------------------------

-- ----------------------------
-- Table structure for reporting_pvjury
-- ----------------------------
DROP TABLE IF EXISTS `reporting_pvjury`;
CREATE TABLE `reporting_pvjury`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semestre` int NOT NULL,
  `nb_etudiants` int UNSIGNED NOT NULL,
  `nb_admis` int UNSIGNED NOT NULL,
  `nb_ajournes` int UNSIGNED NOT NULL,
  `moyenne_generale` decimal(5, 2) NULL DEFAULT NULL,
  `fichier_pdf` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `statut` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_generation` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `genere_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `maquette_campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `reporting_pvjury_maquette_campus_id_semestre_1ad96d55_uniq`(`maquette_campus_id` ASC, `semestre` ASC) USING BTREE,
  INDEX `reporting_pvjury_annee_academique_id_7fbb64d8_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `reporting_pvjury_campus_id_0e90a6bc_fk_core_campus_id`(`campus_id` ASC) USING BTREE,
  INDEX `reporting_pvjury_genere_par_id_9b182cdb_fk_users_utilisateur_id`(`genere_par_id` ASC) USING BTREE,
  CONSTRAINT `reporting_pvjury_annee_academique_id_7fbb64d8_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_pvjury_campus_id_0e90a6bc_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_pvjury_genere_par_id_9b182cdb_fk_users_utilisateur_id` FOREIGN KEY (`genere_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `reporting_pvjury_maquette_campus_id_425b1c85_fk_maquettes` FOREIGN KEY (`maquette_campus_id`) REFERENCES `maquettes_maquettecampus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of reporting_pvjury
-- ----------------------------

-- ----------------------------
-- Table structure for scheduling_disponibiliteenseignant
-- ----------------------------
DROP TABLE IF EXISTS `scheduling_disponibiliteenseignant`;
CREATE TABLE `scheduling_disponibiliteenseignant`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `jour` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `heure_debut` time(6) NOT NULL,
  `heure_fin` time(6) NOT NULL,
  `type_disponibilite` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `motif` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `enseignant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `scheduling_disponibi_annee_academique_id_e3ccb958_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `scheduling__enseign_13dc1b_idx`(`enseignant_id` ASC, `annee_academique_id` ASC) USING BTREE,
  CONSTRAINT `scheduling_disponibi_annee_academique_id_e3ccb958_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_disponibi_enseignant_id_ea85f802_fk_users_uti` FOREIGN KEY (`enseignant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of scheduling_disponibiliteenseignant
-- ----------------------------

-- ----------------------------
-- Table structure for scheduling_emploidutemps
-- ----------------------------
DROP TABLE IF EXISTS `scheduling_emploidutemps`;
CREATE TABLE `scheduling_emploidutemps`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `jour` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `heure_debut` time(6) NOT NULL,
  `heure_fin` time(6) NOT NULL,
  `type_cours` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semaine_debut` date NULL DEFAULT NULL,
  `semaine_fin` date NULL DEFAULT NULL,
  `est_recurrent` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_modification` datetime(6) NOT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `ecue_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `enseignant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `salle_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `statut` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `soumis_le` datetime(6) NULL DEFAULT NULL,
  `valide_le` datetime(6) NULL DEFAULT NULL,
  `publie_le` datetime(6) NULL DEFAULT NULL,
  `valide_par_dg_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `scheduling_emploidut_cree_par_id_9429e007_fk_users_uti`(`cree_par_id` ASC) USING BTREE,
  INDEX `scheduling_emploidutemps_ecue_id_fbcf39cc_fk_maquettes_ecue_id`(`ecue_id` ASC) USING BTREE,
  INDEX `scheduling__annee_a_95ca8a_idx`(`annee_academique_id` ASC, `jour` ASC) USING BTREE,
  INDEX `scheduling__enseign_6b5db7_idx`(`enseignant_id` ASC, `jour` ASC) USING BTREE,
  INDEX `scheduling__salle_i_fe7f15_idx`(`salle_id` ASC, `jour` ASC) USING BTREE,
  INDEX `scheduling_emploidut_valide_par_dg_id_b81bc26e_fk_users_uti`(`valide_par_dg_id` ASC) USING BTREE,
  INDEX `scheduling_emploidutemps_statut_ba0425dc`(`statut` ASC) USING BTREE,
  CONSTRAINT `scheduling_emploidut_annee_academique_id_304c3d62_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_emploidut_cree_par_id_9429e007_fk_users_uti` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_emploidut_enseignant_id_1aa90c99_fk_users_uti` FOREIGN KEY (`enseignant_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_emploidut_valide_par_dg_id_b81bc26e_fk_users_uti` FOREIGN KEY (`valide_par_dg_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_emploidutemps_ecue_id_fbcf39cc_fk_maquettes_ecue_id` FOREIGN KEY (`ecue_id`) REFERENCES `maquettes_ecue` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `scheduling_emploidutemps_salle_id_6427c9b2_fk_core_salle_id` FOREIGN KEY (`salle_id`) REFERENCES `core_salle` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of scheduling_emploidutemps
-- ----------------------------

-- ----------------------------
-- Table structure for token_blacklist_blacklistedtoken
-- ----------------------------
DROP TABLE IF EXISTS `token_blacklist_blacklistedtoken`;
CREATE TABLE `token_blacklist_blacklistedtoken`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `blacklisted_at` datetime(6) NOT NULL,
  `token_id` bigint NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `token_id`(`token_id` ASC) USING BTREE,
  CONSTRAINT `token_blacklist_blacklistedtoken_token_id_3cc7fe56_fk` FOREIGN KEY (`token_id`) REFERENCES `token_blacklist_outstandingtoken` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of token_blacklist_blacklistedtoken
-- ----------------------------
INSERT INTO `token_blacklist_blacklistedtoken` VALUES (1, '2026-04-27 03:54:08.835000', 2);
INSERT INTO `token_blacklist_blacklistedtoken` VALUES (2, '2026-04-27 04:18:37.254000', 5);
INSERT INTO `token_blacklist_blacklistedtoken` VALUES (3, '2026-05-26 10:39:26.531836', 6);

-- ----------------------------
-- Table structure for token_blacklist_outstandingtoken
-- ----------------------------
DROP TABLE IF EXISTS `token_blacklist_outstandingtoken`;
CREATE TABLE `token_blacklist_outstandingtoken`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `token` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(6) NULL DEFAULT NULL,
  `expires_at` datetime(6) NOT NULL,
  `user_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `jti` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_uniq`(`jti` ASC) USING BTREE,
  INDEX `token_blacklist_outs_user_id_83bc629a_fk_users_uti`(`user_id` ASC) USING BTREE,
  CONSTRAINT `token_blacklist_outs_user_id_83bc629a_fk_users_uti` FOREIGN KEY (`user_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 7 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of token_blacklist_outstandingtoken
-- ----------------------------
INSERT INTO `token_blacklist_outstandingtoken` VALUES (1, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3OTg1MzU3NSwiaWF0IjoxNzc3MjYxNTc1LCJqdGkiOiI3NTBmZWNmOTM3YTA0NmZlYWI1NjM3ZGY1NGMyNWRlMSIsInVzZXJfaWQiOiJmYWY1ODc1Zi1lMjUxLTQ4YTctOTljOC02M2QxY2NiY2I2YzYifQ.qZ4C3r2wxcCZXprbomkOIzINX_3FpDp4W74DN_9Oy38', '2026-04-27 03:46:15.273000', '2026-05-27 03:46:15.000000', '066528795ec14feeb0cd2e4de649bfdb', '750fecf937a046feab5637df54c25de1');
INSERT INTO `token_blacklist_outstandingtoken` VALUES (2, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3OTg1Mzc2MSwiaWF0IjoxNzc3MjYxNzYxLCJqdGkiOiJmYjA1NDRjMzBjOWY0MmNjYTY1ZmUxYjc0YTI4ZjMzOCIsInVzZXJfaWQiOiJmYWY1ODc1Zi1lMjUxLTQ4YTctOTljOC02M2QxY2NiY2I2YzYifQ.ys98BVqeH-8f7K82-LSlg-N8Qw4o_ifDREfKnYcb_4M', '2026-04-27 03:49:21.594000', '2026-05-27 03:49:21.000000', '066528795ec14feeb0cd2e4de649bfdb', 'fb0544c30c9f42cca65fe1b74a28f338');
INSERT INTO `token_blacklist_outstandingtoken` VALUES (3, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3OTg1NDA3MCwiaWF0IjoxNzc3MjYyMDcwLCJqdGkiOiJhNjkwZWIyMGJiNmI0NDVmODM5ZTNmY2MyMDkxZmM2OSIsInVzZXJfaWQiOiI1YmExNTJiZC04ZTg4LTQxODgtYWYyMS05NTJiNmYxNjkyYmMifQ.5kE7HFIKtd38IDruez_Vwr_L6z8XvQEFG84fPf77q0U', '2026-04-27 03:54:30.796000', '2026-05-27 03:54:30.000000', 'efe46cb98ebf4160ac5a5d8488d9a95d', 'a690eb20bb6b445f839e3fcc2091fc69');
INSERT INTO `token_blacklist_outstandingtoken` VALUES (4, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3OTg1NDIzNywiaWF0IjoxNzc3MjYyMjM3LCJqdGkiOiIzYmE2MGYzOTJiZjY0ZDY3OGZlN2RjYTZmMDRmOGYyZSIsInVzZXJfaWQiOiJmYWY1ODc1Zi1lMjUxLTQ4YTctOTljOC02M2QxY2NiY2I2YzYifQ.2Dz9anP2srlR873t83xo_LRkY-mUoZ-UEy7babwvXMI', '2026-04-27 03:57:17.290000', '2026-05-27 03:57:17.000000', '066528795ec14feeb0cd2e4de649bfdb', '3ba60f392bf64d678fe7dca6f04f8f2e');
INSERT INTO `token_blacklist_outstandingtoken` VALUES (5, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3OTg1NTIzNywiaWF0IjoxNzc3MjYzMjM3LCJqdGkiOiI1MGQ1ZmU0MjI1NjM0NmRkOWZmN2U1ODRjOGMxYTI0MSIsInVzZXJfaWQiOiJmYWY1ODc1Zi1lMjUxLTQ4YTctOTljOC02M2QxY2NiY2I2YzYifQ.sYoBuNXxPzRQ9D57JNfC4EjbDyct7GFBFyig9BbGLB8', '2026-04-27 04:13:57.601000', '2026-05-27 04:13:57.000000', '066528795ec14feeb0cd2e4de649bfdb', '50d5fe42256346dd9ff7e584c8c1a241');
INSERT INTO `token_blacklist_outstandingtoken` VALUES (6, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc4MDM5Njc1MywiaWF0IjoxNzc5NzkxOTUzLCJqdGkiOiJkYjE2YjZmMjllNDM0OGE5OGY0YTU1ZTk1MDU2OTg5NSIsInVzZXJfaWQiOiIwNjY1Mjg3OS01ZWMxLTRmZWUtYjBjZC0yZTRkZTY0OWJmZGIifQ.VBg_fcp8Hdsk5nEkqooaUeL7G5RvEJhtpg_9o6noQns', '2026-05-26 10:39:13.725507', '2026-06-02 10:39:13.000000', '066528795ec14feeb0cd2e4de649bfdb', 'db16b6f29e4348a98f4a55e950569895');

-- ----------------------------
-- Table structure for users_enseignantprofile
-- ----------------------------
DROP TABLE IF EXISTS `users_enseignantprofile`;
CREATE TABLE `users_enseignantprofile`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `grade` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `specialite` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `diplome_max` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_contrat` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `etablissement_origine` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `heures_service_annuel` decimal(6, 2) NOT NULL,
  `heures_effectuees` decimal(6, 2) NOT NULL,
  `salaire_horaire` decimal(10, 2) NULL DEFAULT NULL,
  `date_prise_poste` date NULL DEFAULT NULL,
  `date_creation` datetime(6) NOT NULL,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `utilisateur_id`(`utilisateur_id` ASC) USING BTREE,
  CONSTRAINT `users_enseignantprof_utilisateur_id_f125c4a1_fk_users_uti` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_enseignantprofile
-- ----------------------------

-- ----------------------------
-- Table structure for users_etudiantprofile
-- ----------------------------
DROP TABLE IF EXISTS `users_etudiantprofile`;
CREATE TABLE `users_etudiantprofile`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau_actuel_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `situation` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `mention_bac` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `serie_bac` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `annee_bac` int UNSIGNED NULL DEFAULT NULL,
  `etablissement_bac` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `numero_table` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `filiere_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `utilisateur_id`(`utilisateur_id` ASC) USING BTREE,
  INDEX `users_etudiantprofile_filiere_id_2de2657f_fk_academic_filiere_id`(`filiere_id` ASC) USING BTREE,
  INDEX `users_etudiantprofile_niveau_actuel_id_6f87c19c`(`niveau_actuel_id` ASC) USING BTREE,
  CONSTRAINT `users_etudiantprofil_niveau_actuel_id_6f87c19c_fk_academic_` FOREIGN KEY (`niveau_actuel_id`) REFERENCES `academic_niveauetude` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_etudiantprofil_utilisateur_id_ad198eac_fk_users_uti` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_etudiantprofile_filiere_id_2de2657f_fk_academic_filiere_id` FOREIGN KEY (`filiere_id`) REFERENCES `academic_filiere` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_etudiantprofile
-- ----------------------------

-- ----------------------------
-- Table structure for users_lienparentetudiant
-- ----------------------------
DROP TABLE IF EXISTS `users_lienparentetudiant`;
CREATE TABLE `users_lienparentetudiant`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `relation` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_actif` tinyint(1) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `etudiant_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `parent_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `users_lienparentetudiant_parent_id_etudiant_id_b6e31ada_uniq`(`parent_id` ASC, `etudiant_id` ASC) USING BTREE,
  INDEX `users_lienparentetud_etudiant_id_ab180928_fk_users_etu`(`etudiant_id` ASC) USING BTREE,
  CONSTRAINT `users_lienparentetud_etudiant_id_ab180928_fk_users_etu` FOREIGN KEY (`etudiant_id`) REFERENCES `users_etudiantprofile` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_lienparentetud_parent_id_8e6b8c65_fk_users_uti` FOREIGN KEY (`parent_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_lienparentetudiant
-- ----------------------------

-- ----------------------------
-- Table structure for users_parrainage
-- ----------------------------
DROP TABLE IF EXISTS `users_parrainage`;
CREATE TABLE `users_parrainage`  (
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `statut` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_parrainage` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nb_rencontres` int UNSIGNED NOT NULL,
  `derniere_rencontre` datetime(6) NULL DEFAULT NULL,
  `notes_rencontres` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `note_parrain` smallint UNSIGNED NULL DEFAULT NULL,
  `commentaire_filleul` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `date_activation` datetime(6) NULL DEFAULT NULL,
  `date_fin` datetime(6) NULL DEFAULT NULL,
  `annee_academique_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `attribue_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `filleul_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `parrain_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `filleul_id`(`filleul_id` ASC) USING BTREE,
  UNIQUE INDEX `users_parrainage_filleul_id_annee_academique_id_b97d3980_uniq`(`filleul_id` ASC, `annee_academique_id` ASC) USING BTREE,
  INDEX `users_parrainage_annee_academique_id_92499e07_fk_core_anne`(`annee_academique_id` ASC) USING BTREE,
  INDEX `users_parrainage_attribue_par_id_6b9242e2_fk_users_uti`(`attribue_par_id` ASC) USING BTREE,
  INDEX `users_parrainage_parrain_id_b002354d_fk_users_etudiantprofile_id`(`parrain_id` ASC) USING BTREE,
  CONSTRAINT `users_parrainage_annee_academique_id_92499e07_fk_core_anne` FOREIGN KEY (`annee_academique_id`) REFERENCES `core_anneeacademique` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_parrainage_attribue_par_id_6b9242e2_fk_users_uti` FOREIGN KEY (`attribue_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_parrainage_filleul_id_c5ba2a69_fk_users_etudiantprofile_id` FOREIGN KEY (`filleul_id`) REFERENCES `users_etudiantprofile` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_parrainage_parrain_id_b002354d_fk_users_etudiantprofile_id` FOREIGN KEY (`parrain_id`) REFERENCES `users_etudiantprofile` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `parrain_different_filleul` CHECK (`parrain_id` <> `filleul_id`)
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_parrainage
-- ----------------------------

-- ----------------------------
-- Table structure for users_utilisateur
-- ----------------------------
DROP TABLE IF EXISTS `users_utilisateur`;
CREATE TABLE `users_utilisateur`  (
  `password` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_login` datetime(6) NULL DEFAULT NULL,
  `is_superuser` tinyint(1) NOT NULL,
  `username` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `first_name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_staff` tinyint(1) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `date_joined` datetime(6) NOT NULL,
  `id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `matricule` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `photo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `telephone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_naissance` date NULL DEFAULT NULL,
  `lieu_naissance` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `sexe` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `nationalite` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_actif` tinyint(1) NOT NULL,
  `email_verifie` tinyint(1) NOT NULL,
  `preferences` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `derniere_connexion` datetime(6) NULL DEFAULT NULL,
  `email` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `campus_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `cree_par_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `username`(`username` ASC) USING BTREE,
  UNIQUE INDEX `matricule`(`matricule` ASC) USING BTREE,
  UNIQUE INDEX `email`(`email` ASC) USING BTREE,
  INDEX `users_utili_role_df4c9f_idx`(`role` ASC, `campus_id` ASC) USING BTREE,
  INDEX `users_utili_matricu_d4f9b1_idx`(`matricule` ASC) USING BTREE,
  INDEX `users_utili_est_act_671339_idx`(`est_actif` ASC) USING BTREE,
  INDEX `users_utilisateur_campus_id_0ee62661_fk_core_campus_id`(`campus_id` ASC) USING BTREE,
  INDEX `users_utilisateur_cree_par_id_5411eaaf_fk_users_utilisateur_id`(`cree_par_id` ASC) USING BTREE,
  INDEX `users_utilisateur_role_d23af108`(`role` ASC) USING BTREE,
  CONSTRAINT `users_utilisateur_campus_id_0ee62661_fk_core_campus_id` FOREIGN KEY (`campus_id`) REFERENCES `core_campus` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_utilisateur_cree_par_id_5411eaaf_fk_users_utilisateur_id` FOREIGN KEY (`cree_par_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_utilisateur
-- ----------------------------
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$870000$knKmgZmby3cS6v4bWFOnI9$v1mF6SM6wjK8hEAr1NjUEbIKw53FMin8VAcp6Xdc6yk=', '2026-05-26 10:39:13.808867', 1, 'dg.konan', 'Konan', 'DG', 1, 1, '2026-04-27 03:44:20.315000', '066528795ec14feeb0cd2e4de649bfdb', 'DG-2026-001', 'DG', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:20.315000', NULL, 'dg@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$XjF07oQRKuIjb0OQxT7s2e$tHubjgmhTdA6JlerGuXeGV5fiEKRxYRz48zgGMvlRvE=', NULL, 0, 'ens.kone', 'Kone', 'Enseignant', 0, 1, '2026-04-27 03:44:28.161000', '4a467d19312944ffa10b5540048e8874', 'ENS-2026-001', 'ENSEIGNANT', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:28.162000', NULL, 'enseignant@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$I7yrBLywmKU8loxtfKTHVU$TvoJXE/g0yALDk1jd052uP1oG2Zfjiqa2EJaNCY6eos=', NULL, 1, 'admin', 'Super', 'Admin', 1, 1, '2026-04-27 03:44:18.444000', '8e9fa655e22647fe96082f71d401cbd1', 'SA-2026-290', 'SUPER_ADMIN', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:18.446000', NULL, 'admin@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$Vr59AtNqiqkzItF995UQyB$KKrt2SwOga0BrFeOysK7mQQTr7HmGQrorLyYrtz7oo8=', NULL, 0, 'parent.brou', 'Brou', 'Parent', 0, 1, '2026-04-27 03:44:30.071000', '92a451385927411a968394eaf980a5a1', 'PAR-2026-001', 'PARENT', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:30.072000', NULL, 'parent@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$YoZzhPuU7MObQ2vaghGnDm$tpIRF8ukY9ax1MY0lx7B4I7F8s0LzO1HO5yHWn+nSnQ=', NULL, 0, 'compta.abj', 'Abidjan', 'Comptabilite', 1, 1, '2026-04-27 03:44:26.057000', 'a52121a8683f45878e9c3473d2ac363d', 'COMPTA-2026-001', 'COMPTABILITE', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:26.058000', NULL, 'compta@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$o2PxwsNfqvovwkbtOIqVbc$JOz9tROIzvZag/Ku845H1x8fTTX9kP0q2Ph0+GsBUvc=', NULL, 0, 'kb_2026_dawm_0001', 'Etudiant', 'DAWM', 0, 1, '2026-04-27 03:44:32.045000', 'ae647b60747e43aa8c7e06becd125114', 'KB-2026-DAWM-0001', 'ETUDIANT', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:32.046000', NULL, 'etudiant@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$UROjUBrTmPBo721NAQ4njE$fR0QvcGAOIkZgQ9Ye/T/ZUuNKfbDTq4JNdhp1/7Fy5s=', NULL, 0, 'scolarite.abj', 'Abidjan', 'Scolarite', 1, 1, '2026-04-27 03:44:24.210000', 'c01e55dd39b34eebb41e3e7b26688738', 'SCO-2026-001', 'SCOLARITE', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:24.210000', NULL, 'scolarite@uist.ci', NULL, NULL);
INSERT INTO `users_utilisateur` VALUES ('pbkdf2_sha256$1000000$hn30UZINM7urWjI5otqJWH$1DxfOVeOLtUCQUsr1g4kixEQx86IkIJi+QkGWiaq4H4=', '2026-04-27 03:54:30.801000', 0, 'dir.abidjan', 'Abidjan', 'Directeur', 1, 1, '2026-04-27 03:44:22.232000', 'efe46cb98ebf4160ac5a5d8488d9a95d', 'DIR-2026-001', 'DIRECTEUR', '', '', NULL, '', '', 'Ivoirienne', '', 1, 0, '{}', '2026-04-27 03:44:22.233000', NULL, 'directeur@uist.ci', NULL, NULL);

-- ----------------------------
-- Table structure for users_utilisateur_groups
-- ----------------------------
DROP TABLE IF EXISTS `users_utilisateur_groups`;
CREATE TABLE `users_utilisateur_groups`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `group_id` int NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `users_utilisateur_groups_utilisateur_id_group_id_753c4b93_uniq`(`utilisateur_id` ASC, `group_id` ASC) USING BTREE,
  INDEX `users_utilisateur_groups_group_id_a71698e9_fk_auth_group_id`(`group_id` ASC) USING BTREE,
  CONSTRAINT `users_utilisateur_gr_utilisateur_id_a9ec7e2b_fk_users_uti` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_utilisateur_groups_group_id_a71698e9_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_utilisateur_groups
-- ----------------------------

-- ----------------------------
-- Table structure for users_utilisateur_user_permissions
-- ----------------------------
DROP TABLE IF EXISTS `users_utilisateur_user_permissions`;
CREATE TABLE `users_utilisateur_user_permissions`  (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `utilisateur_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `users_utilisateur_user_p_utilisateur_id_permissio_76fca242_uniq`(`utilisateur_id` ASC, `permission_id` ASC) USING BTREE,
  INDEX `users_utilisateur_us_permission_id_c32f2ac3_fk_auth_perm`(`permission_id` ASC) USING BTREE,
  CONSTRAINT `users_utilisateur_us_permission_id_c32f2ac3_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `users_utilisateur_us_utilisateur_id_fce4c46b_fk_users_uti` FOREIGN KEY (`utilisateur_id`) REFERENCES `users_utilisateur` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users_utilisateur_user_permissions
-- ----------------------------

SET FOREIGN_KEY_CHECKS = 1;
