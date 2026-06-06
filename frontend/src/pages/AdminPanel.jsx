import { useState, useEffect } from 'react';
import api from '../services/api';

const mockCalendar = [
  { id: 1, ecole: 'ENSA (Réseau)', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026', lien: 'https://www.ensa.ac.ma' },
  { id: 2, ecole: 'ENSIAS', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026 (CNC)', lien: 'https://www.ensias.ma' },
  { id: 3, ecole: 'EMI', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026 (CNC)', lien: 'https://www.emi.ac.ma' },
  { id: 4, ecole: 'Médecine (FMPM/FMPF)', postulation: 'Juillet 2026', concours: 'Septembre 2026', lien: 'https://www.enssup.gov.ma' },
  { id: 5, ecole: 'ENCG (Réseau)', postulation: 'Mai–Juin 2026', concours: 'Juillet 2026 (TAFEM)', lien: 'https://www.encg.ma' },
];

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/auth/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      try {
        await api.delete(`/auth/users/${id}`);
        fetchUsers();
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const handleEditRole = async (user) => {
    const newRole = user.role === 'Admin' ? 'Bachelier' : 'Admin';
    if (window.confirm(`Changer le rôle de ${user.username} en ${newRole} ?`)) {
      try {
        await api.put(`/auth/users/${user.id_user}/role`, { role: newRole });
        fetchUsers();
      } catch (error) {
        console.error('Erreur lors de la modification:', error);
      }
    }
  };

  const totalUsers = users.length;
  const bacheliers = users.filter(u => u.role === 'Bachelier' || u.role === 'bachelier').length;
  const admins = users.filter(u => u.role === 'Admin' || u.role === 'admin').length;

  return (
    <div className="page">
      <div className="container admin-panel">
        <div className="dashboard-header">
          <h1 className="gradient-text">Panneau d'Administration</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Gérez les utilisateurs et le contenu de la plateforme</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{totalUsers}</div>
            <div className="stat-label">Utilisateurs totaux</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{bacheliers}</div>
            <div className="stat-label">Bacheliers actifs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{admins}</div>
            <div className="stat-label">Administrateurs</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button
            className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Utilisateurs
          </button>
          <button
            className={`btn ${activeTab === 'calendar' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('calendar')}
          >
            📅 Calendrier
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="glass-card" style={{ animation: 'fadeInUp 0.3s ease' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Gestion des Utilisateurs</h3>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Rôle</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id_user}>
                      <td>{user.id_user}</td>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge ${user.role?.toLowerCase() === 'admin' ? 'badge-admin' : 'badge-bachelier'}`}>
                          {user.role || 'Bachelier'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => handleEditRole(user)} className="btn btn-secondary btn-sm">✏️ Modifier</button>
                          <button onClick={() => handleDeleteUser(user.id_user)} className="btn btn-danger btn-sm">🗑️ Supprimer</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Calendar Tab */}
        {activeTab === 'calendar' && (
          <div className="glass-card" style={{ animation: 'fadeInUp 0.3s ease' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Gestion du Calendrier</h3>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>École / Formation</th>
                    <th>Postulation</th>
                    <th>Concours Écrit</th>
                    <th>Lien Officiel</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockCalendar.map(item => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.ecole}</td>
                      <td>{item.postulation}</td>
                      <td>{item.concours}</td>
                      <td>
                        <a href={item.lien} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-secondary)' }}>
                          {item.lien.replace('https://', '')} ↗
                        </a>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-secondary btn-sm">✏️ Modifier</button>
                          <button className="btn btn-danger btn-sm">🗑️ Supprimer</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
