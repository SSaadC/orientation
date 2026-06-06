const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-logo">ORIENTATION</div>
            <p className="footer-description">
              Votre guide complet pour l'orientation post-bac au Maroc. 
              Découvrez les filières, écoles et concours qui façonneront votre avenir.
            </p>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📧 contact@orientation.ma</p>
            <p>📞 +212 643 70 48 30</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Orientation Maroc — Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
