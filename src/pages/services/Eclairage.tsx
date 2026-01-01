import { Link } from "react-router-dom";
import { Lightbulb, ArrowRight, Phone, CheckCircle, Zap, TrendingDown } from "lucide-react";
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

const Eclairage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={serviceImages.eclairage.hero}
            alt="Éclairage LED"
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
              Éclairage / Relamping
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Éclairez mieux, dépensez moins
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nous vous accompagnons dans vos projets d'éclairage LED et de relamping pour améliorer 
              votre confort tout en réduisant votre consommation. Angle performance et ROI du relamping.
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
                Performance et économies
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Le passage à l'éclairage LED permet de réduire considérablement votre consommation 
                d'énergie tout en améliorant la qualité de l'éclairage. Que ce soit pour votre habitat 
                ou votre entreprise, le relamping LED offre un excellent retour sur investissement.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nous vous accompagnons dans le choix des solutions adaptées et réalisons l'installation 
                complète de votre projet d'éclairage.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-xl p-8 relative overflow-hidden min-h-[400px]"
            >
              <img
                src={serviceImages.eclairage.thumbnail}
                alt="Éclairage LED - Installation"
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
                    <Zap className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Jusqu'à 80% d'économies</h3>
                    <p className="text-muted-foreground text-sm">Réduction de la consommation</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Lightbulb className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Durée de vie 10x supérieure</h3>
                    <p className="text-muted-foreground text-sm">Moins de remplacements</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <TrendingDown className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">ROI rapide</h3>
                    <p className="text-muted-foreground text-sm">Amortissement en 2-3 ans</p>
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
            title="Éclairage LED et relamping"
            description="Des solutions adaptées à tous vos besoins"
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
                icon: Lightbulb,
                title: "Éclairage LED résidentiel",
                description: "Installation d'éclairage LED pour votre habitat : spots, plafonniers, appliques et éclairage extérieur.",
                features: [
                  "Spots LED",
                  "Plafonniers LED",
                  "Appliques et suspensions",
                  "Éclairage extérieur",
                ],
              },
              {
                icon: Zap,
                title: "Relamping professionnel",
                description: "Remplacement de vos anciens éclairages par des solutions LED pour entreprises et commerces.",
                features: [
                  "Relamping complet",
                  "Éclairage commercial",
                  "Éclairage industriel",
                  "Optimisation consommation",
                ],
              },
              {
                icon: CheckCircle,
                title: "Éclairage sur mesure",
                description: "Conception et réalisation de projets d'éclairage personnalisés selon vos besoins.",
                features: [
                  "Étude d'éclairage",
                  "Conception sur mesure",
                  "Installation complète",
                  "Mise en service",
                ],
              },
              {
                icon: TrendingDown,
                title: "Audit énergétique",
                description: "Analyse de votre consommation et recommandations pour optimiser votre éclairage.",
                features: [
                  "Diagnostic consommation",
                  "Recommandations",
                  "Estimation économies",
                  "Plan d'action",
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
                      src={serviceImages.eclairage.thumbnail}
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
            title="Pourquoi passer au LED"
            description="Performance, économies et confort"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Économies d'énergie",
                description: "Réduction de 70 à 80% de votre consommation d'électricité pour l'éclairage.",
              },
              {
                title: "Durée de vie",
                description: "Durée de vie 10 fois supérieure aux ampoules classiques, moins de remplacements.",
              },
              {
                title: "Qualité d'éclairage",
                description: "Meilleure qualité de lumière, confort visuel optimal et rendu des couleurs.",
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
              Évaluer mon projet d'éclairage
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit avec estimation des économies.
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

export default Eclairage;

