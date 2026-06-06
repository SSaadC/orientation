import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAnchorClick = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="navbar-logo">ORIENTATION</Link>
          
          <ul className="navbar-links">
            <li><Link to="/" onClick={handleHomeClick}>Accueil</Link></li>
            <li><a href="#ecoles" onClick={(e) => handleAnchorClick(e, 'ecoles')}>Écoles</a></li>
            <li><a href="#calendrier" onClick={(e) => handleAnchorClick(e, 'calendrier')}>Calendrier</a></li>
            <li><a href="#ressources" onClick={(e) => handleAnchorClick(e, 'ressources')}>Ressources</a></li>
          </ul>

          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                <Link to={user?.role?.toLowerCase() === 'admin' ? '/admin' : '/dashboard'} className="btn btn-secondary btn-sm">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn btn-primary btn-sm">
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">Connexion</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Inscription</Link>
              </>
            )}
          </div>

          <button 
            className={`hamburger ${mobileOpen ? 'active' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} />
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" onClick={(e) => { handleHomeClick(e); setMobileOpen(false); }}>Accueil</Link>
        <a href="#ecoles" onClick={(e) => { handleAnchorClick(e, 'ecoles'); setMobileOpen(false); }}>Écoles</a>
        <a href="#calendrier" onClick={(e) => handleAnchorClick(e, 'calendrier')}>Calendrier</a>
        <a href="#ressources" onClick={(e) => handleAnchorClick(e, 'ressources')}>Ressources</a>
        {isAuthenticated ? (
          <>
            <Link to={user?.role?.toLowerCase() === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link>
            <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>Déconnexion</a>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
