-- Script d'initialisation de la base de données
CREATE DATABASE IF NOT EXISTS `orientation_bacheliers`;
USE `orientation_bacheliers`;

CREATE TABLE IF NOT EXISTS `user` (
  `id_user` INT(11) NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) NOT NULL DEFAULT 'Bachelier',
  `status` VARCHAR(20) NOT NULL DEFAULT 'Actif',
  PRIMARY KEY (`id_user`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertion du compte administrateur par défaut
-- Mot de passe : admin123 (hashé avec bcrypt)
INSERT IGNORE INTO `user` (`username`, `email`, `password`, `role`, `status`) VALUES
('Admin Principal', 'admin@orientation.ma', '$2b$10$C8YQ2.gX1N2uL0K2bQ9n1uYk6O3Hw/GzP2.M5kX5/6k7m4k4o1', 'Admin', 'Actif');
