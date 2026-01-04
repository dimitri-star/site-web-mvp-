import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Shield, Award } from "lucide-react";
import { company } from "@/data/company";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Partenaires/Certifications */}
        <div className="mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3 text-center">
            Ils nous font confiance
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-background mb-8 text-center">
            Nos partenaires
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="bg-background/10 rounded-xl p-6 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Shield className="w-10 h-10 text-primary" />
                <Award className="w-10 h-10 text-primary" />
              </div>
              <p className="font-display text-lg font-semibold text-background mb-1">Consuel</p>
              <p className="text-sm text-background/70">Qualifelec</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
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
                  {company.name}
                </p>
                <p className="text-xs text-background/60 tracking-wide uppercase">
                  {company.activity}
                </p>
              </div>
            </div>
            <p className="text-background/70 max-w-md leading-relaxed mb-4">
              Entreprise d'électricité générale à {company.location} ({company.postalCode}) depuis {company.founded}. 
              Nous réalisons vos installations électriques neuves, rénovations et mises en conformité avec expertise et professionnalisme.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="text-background/70 hover:text-primary transition-colors">
                  Électricité générale
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-background/70 hover:text-primary transition-colors">
                  Courants faibles
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-background/70 hover:text-primary transition-colors">
                  Chauffage & Climatisation
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-background/70 hover:text-primary transition-colors">
                  Éclairage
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
                  href={company.phoneHref}
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-primary" />
                  <span>{company.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={company.emailHref}
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-primary" />
                  <span className="text-sm break-all">{company.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <span>{company.location} ({company.postalCode})</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Carte Google Maps */}
        <div className="mb-12">
          <div className="bg-background/10 rounded-xl overflow-hidden aspect-[2/1]">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dRWTGQxEwl0Fng&q=${encodeURIComponent(`${company.location} ${company.postalCode}`)}`}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
            <p className="text-sm text-background/50">
              © {new Date().getFullYear()} {company.name}. Tous droits réservés.
            </p>
            <p className="text-sm text-background/50">
              {company.activity} · {company.location} ({company.postalCode})
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/mentions-legales" className="text-background/50 hover:text-primary transition-colors">
              Mentions légales
            </Link>
            <Link to="/politique-confidentialite" className="text-background/50 hover:text-primary transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
