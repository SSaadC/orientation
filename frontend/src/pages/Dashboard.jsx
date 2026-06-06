import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="container dashboard">
        <div className="dashboard-header">
          <h1>
            <span className="gradient-text">Bienvenue, {user?.name || 'Bachelier'} 👋</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Votre espace personnel d'orientation</p>
        </div>

        {/* Profile Card */}
        <div className="glass-card" style={{ marginBottom: '2rem', animation: 'fadeInUp 0.5s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 800
            }}>
              {user?.name?.charAt(0)?.toUpperCase() || 'B'}
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>{user?.name || 'Bachelier'}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{user?.email || 'email@example.com'}</p>
              <span className={`badge ${user?.role?.toLowerCase() === 'admin' ? 'badge-admin' : 'badge-bachelier'}`}>
                {user?.role || 'Bachelier'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">1</div>
            <div className="stat-label">Quiz complétés</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">—</div>
            <div className="stat-label">Filière recommandée</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">0</div>
            <div className="stat-label">Inscriptions</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card" style={{ textAlign: 'center', animation: 'fadeInUp 0.7s ease' }}>
          <h3 style={{ marginBottom: '1rem' }}>Actions Rapides</h3>
          <p style={{ marginBottom: '1.5rem' }}>Découvrez quelle filière correspond le mieux à votre profil</p>
          <Link to="/quiz" className="btn btn-primary btn-lg">
            🎯 Passer le Quiz d'Orientation
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="glass-card" style={{ marginTop: '2rem', animation: 'fadeInUp 0.9s ease' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Activité Récente</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: '📝', text: 'Inscription sur la plateforme', date: "Aujourd'hui" },
              { icon: '🔍', text: "Consultation des écoles d'ingénieurs", date: "Aujourd'hui" },
              { icon: '📅', text: 'Consultation du calendrier des concours', date: "Aujourd'hui" },
            ].map((activity, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 'var(--radius-md)',
                borderLeft: '3px solid var(--accent-primary)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>{activity.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: 0 }}>{activity.text}</p>
                </div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{activity.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
