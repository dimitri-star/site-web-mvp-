import { Link } from "react-router-dom";
import { Thermometer, ArrowRight, Phone, CheckCircle, Droplets, Wind } from "lucide-react";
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

const ChauffageClimatisation = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={serviceImages.chauffage.hero}
            alt="Chauffage et climatisation"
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
              Chauffage & Climatisation
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Des solutions efficaces pour votre confort toute l'année
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Chauffage électrique, radiateurs et climatisation : nous vous proposons des installations 
              adaptées à vos besoins pour un confort optimal et des économies d'énergie.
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
                Confort et économies d'énergie
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Que vous souhaitiez installer un nouveau système de chauffage, remplacer vos radiateurs 
                ou équiper votre logement d'une climatisation, nous vous accompagnons dans le choix de 
                la solution la plus adaptée à vos besoins et à votre budget.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nos solutions privilégient l'efficacité énergétique pour réduire votre consommation tout 
                en garantissant votre confort toute l'année.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-xl p-8 relative overflow-hidden min-h-[400px]"
            >
              <img
                src={serviceImages.chauffage.thumbnail}
                alt="Chauffage et climatisation - Installation"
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
                    <Thermometer className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Chauffage électrique</h3>
                    <p className="text-muted-foreground text-sm">Radiateurs, planchers chauffants</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Wind className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Climatisation</h3>
                    <p className="text-muted-foreground text-sm">Split, multi-split, réversible</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Droplets className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Économies d'énergie</h3>
                    <p className="text-muted-foreground text-sm">Solutions performantes et écologiques</p>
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
            subtitle="Nos solutions"
            title="Chauffage et climatisation"
            description="Des installations adaptées à vos besoins"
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
                icon: Thermometer,
                title: "Chauffage électrique",
                description: "Installation et remplacement de radiateurs électriques, planchers chauffants et systèmes de régulation.",
                features: [
                  "Radiateurs électriques",
                  "Plancher chauffant",
                  "Régulation programmable",
                  "Économies d'énergie",
                ],
              },
              {
                icon: Wind,
                title: "Climatisation",
                description: "Installation de systèmes de climatisation pour votre confort en été et toute l'année.",
                features: [
                  "Split système",
                  "Multi-split",
                  "Climatisation réversible",
                  "Installation professionnelle",
                ],
              },
              {
                icon: Droplets,
                title: "Rénovation énergétique",
                description: "Remplacement d'anciens systèmes par des solutions plus performantes et économes.",
                features: [
                  "Remplacement radiateurs",
                  "Optimisation consommation",
                  "Régulation intelligente",
                  "Amélioration confort",
                ],
              },
              {
                icon: CheckCircle,
                title: "Maintenance et dépannage",
                description: "Entretien et dépannage de vos installations de chauffage et climatisation.",
                features: [
                  "Entretien régulier",
                  "Dépannage d'urgence",
                  "Remplacement pièces",
                  "Conseil et optimisation",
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
                      src={serviceImages.chauffage.thumbnail}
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
            title="Pourquoi choisir nos solutions"
            description="Confort, économies et performance"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Confort optimal",
                description: "Température idéale toute l'année, été comme hiver.",
              },
              {
                title: "Économies d'énergie",
                description: "Solutions performantes pour réduire votre consommation.",
              },
              {
                title: "Installation professionnelle",
                description: "Pose et mise en service par des professionnels qualifiés.",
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
              Comparer nos solutions de chauffage
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit et personnalisé.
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

export default ChauffageClimatisation;

