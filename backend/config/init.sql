-- ============================================
-- Orientation Maroc — Initialisation de la DB
-- ============================================

CREATE DATABASE IF NOT EXISTS orientation_bacheliers
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE orientation_bacheliers;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS user (
  id_user    INT            AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(100)   NOT NULL,
  email      VARCHAR(255)   NOT NULL UNIQUE,
  password   VARCHAR(255)   NOT NULL,
  role       VARCHAR(50)    NOT NULL DEFAULT 'Bachelier',
  status     VARCHAR(20)    NOT NULL DEFAULT 'Actif',
  created_at TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Compte admin par défaut (mot de passe : admin123)
-- Le hash bcrypt ci-dessous correspond à "admin123" avec 10 salt rounds
INSERT INTO user (username, email, password, role, status)
VALUES (
  'admin',
  'admin@orientation.ma',
  '$2b$10$B0/3b6.qQA6F.tdv3Zb.X.mVxFT7cctcMXFLyBWcOe/54o2qpWcYa',
  'Admin',
  'Actif'
)
ON DUPLICATE KEY UPDATE id_user = id_user;
