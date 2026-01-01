import { Link } from "react-router-dom";
import { Car, ArrowRight, Phone, CheckCircle, Zap, Home, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";
import { serviceImages } from "@/data/images";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const BorneRechargeVE = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={serviceImages.borneVE.hero}
            alt="Borne de recharge VE"
            className="w-full h-full object-cover opacity-10"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Borne de recharge véhicule électrique
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Rechargez votre véhicule à domicile ou au travail en toute sécurité
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Installation de bornes de recharge pour véhicules électriques, conforme aux normes en vigueur. 
              Angle modernité et future-proof. Pour particuliers et entreprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Installateur agréé de bornes de recharge
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Avec l'essor des véhicules électriques, l'installation d'une borne de recharge à domicile 
                ou sur votre lieu de travail devient essentielle. Nous vous accompagnons dans votre projet 
                d'installation de borne de recharge VE.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nos installations respectent les normes en vigueur et garantissent une recharge sécurisée 
                et performante de votre véhicule électrique.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-xl p-8 relative overflow-hidden min-h-[400px]"
            >
              <img
                src={serviceImages.borneVE.thumbnail}
                alt="Borne de recharge véhicule électrique - Installation"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
              <div className="relative z-10">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Home className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Installation résidentielle</h3>
                    <p className="text-muted-foreground text-sm">Borne à domicile, garage, parking privé</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Installation professionnelle</h3>
                    <p className="text-muted-foreground text-sm">Entreprises, commerces, parkings publics</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Zap className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Conformité garantie</h3>
                    <p className="text-muted-foreground text-sm">Normes NF EN 61851, installation sécurisée</p>
                  </div>
                </div>
              </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Nos prestations"
            title="Installation de bornes de recharge"
            description="Solutions adaptées à vos besoins"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                icon: Home,
                title: "Borne résidentielle",
                description: "Installation de borne de recharge à domicile pour recharger votre véhicule électrique en toute sécurité.",
                features: [
                  "Borne murale ou sur socle",
                  "Puissance 3,7 à 22 kW",
                  "Installation conforme",
                  "Mise en service",
                ],
              },
              {
                icon: Building2,
                title: "Borne professionnelle",
                description: "Installation de bornes de recharge pour entreprises, commerces et parkings publics.",
                features: [
                  "Bornes multiples",
                  "Gestion centralisée",
                  "Facturation possible",
                  "Solutions sur mesure",
                ],
              },
              {
                icon: Zap,
                title: "Mise en service",
                description: "Installation complète avec mise en service et formation à l'utilisation de votre borne.",
                features: [
                  "Installation complète",
                  "Mise en service",
                  "Formation utilisateur",
                  "Support technique",
                ],
              },
              {
                icon: CheckCircle,
                title: "Maintenance",
                description: "Entretien et maintenance de votre borne de recharge pour garantir son bon fonctionnement.",
                features: [
                  "Contrôle régulier",
                  "Maintenance préventive",
                  "Dépannage",
                  "Mise à jour logicielle",
                ],
              },
            ].map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  className="bg-card rounded-xl p-8 shadow-soft border border-border/50 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 overflow-hidden rounded-xl">
                    <img
                      src={serviceImages.borneVE.thumbnail}
                      alt={service.title}
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Avantages"
            title="Pourquoi installer une borne de recharge"
            description="Confort, sécurité et performance"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Recharge à domicile",
                description: "Rechargez votre véhicule électrique chez vous, à votre rythme et en toute sécurité.",
              },
              {
                title: "Installation sécurisée",
                description: "Installation conforme aux normes NF EN 61851 pour une recharge sécurisée.",
              },
              {
                title: "Future-proof",
                description: "Solutions compatibles avec tous les véhicules électriques et évolutives.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-foreground text-card">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Installer ma borne
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit pour l'installation de votre borne de recharge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0563000000">
                  <Phone className="w-5 h-5" />
                  Nous appeler
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BorneRechargeVE;

