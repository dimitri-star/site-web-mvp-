import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo-gramaglia.png"
                alt="Logo Gramaglia - Électricité générale"
                className="h-12 w-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="w-10 h-10 rounded-sm bg-primary items-center justify-center" style={{ display: 'none' }}>
                <span className="text-primary-foreground font-display font-bold text-xl">G</span>
              </div>
              <div>
                <p className="font-display font-semibold text-lg leading-tight">
                  SARL Gramaglia
                </p>
                <p className="text-xs text-background/60 tracking-wide uppercase">
                  Électricité générale
                </p>
              </div>
            </div>
            <p className="text-background/70 max-w-md leading-relaxed">
              Entreprise d'électricité générale à Montauban (82) depuis 2007. 
              Nous réalisons vos installations électriques neuves, rénovations et mises en conformité avec expertise et professionnalisme.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-background/70 hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-background/70 hover:text-primary transition-colors">
                  Nos services
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="text-background/70 hover:text-primary transition-colors">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link to="/avis" className="text-background/70 hover:text-primary transition-colors">
                  Avis clients
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/70 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:0563000000"
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-primary" />
                  <span>05 63 00 00 00</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@electricien-gramaglia.fr"
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-primary" />
                  <span>contact@electricien-gramaglia.fr</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <span>Montauban (82000)<br />et alentours</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} SARL Gramaglia. Tous droits réservés.
          </p>
          <p className="text-sm text-background/50">
            Électricité générale · Montauban (82)
          </p>
        </div>
      </div>
    </footer>
  );
}
