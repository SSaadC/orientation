# Plateforme Orientation Maroc (MVP)

Ce projet est composé d'une API backend (Node.js/Express) et d'une interface frontend (React/Vite).

## ⚠️ Prérequis
1. Avoir **Node.js** installé sur sa machine (version 18+ recommandée).
2. Avoir un serveur **MySQL** (ex: MySQL Server, MySQL Workbench, etc.) pour la base de données.

---

## ÉTAPE 1 : Configuration de la Base de Données
1. Assurez-vous que votre serveur MySQL est en cours d'exécution.
2. Ouvrez votre gestionnaire de base de données (ex: MySQL Workbench).
3. Importez et exécutez le fichier **`database.sql`** qui se trouve à la racine de ce projet.
   *(Cela va créer la base `orientation_bacheliers`, la table `user`, et le compte admin par défaut).*

---

## ÉTAPE 2 : Démarrer le Backend (API)
1. Ouvrez un terminal et placez-vous dans le dossier `backend` :
   ```bash
   cd backend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Vérifiez le fichier `.env`. Si votre MySQL a un mot de passe pour l'utilisateur `root`, ajoutez-le à la ligne `DB_PASSWORD=`. (Si vous n'avez pas de mot de passe, laissez vide).
4. Lancez le serveur :
   ```bash
   npm start
   ```
   *(Le terminal affichera "Server running on port 5000")*

---

## ÉTAPE 3 : Démarrer le Frontend (React)
1. Ouvrez un **deuxième terminal** et placez-vous dans le dossier `frontend` :
   ```bash
   cd frontend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez le site web :
   ```bash
   npm run dev
   ```
4. Ouvrez votre navigateur et allez sur l'adresse indiquée (généralement **http://localhost:5173**).

---

## 🔑 Accès Administrateur par défaut
- **Email** : `admin@orientation.ma`
- **Mot de passe** : `admin123`
