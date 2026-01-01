import { Link } from "react-router-dom";
import { Building, Wrench, Home, Hammer, Paintbrush, Layers, ArrowRight, Phone, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";

const services = [
  {
    icon: Building,
    title: "Construction neuve",
    description: "Réalisation complète de maisons individuelles, extensions, surélévations et garages. Du gros œuvre aux finitions.",
    features: [
      "Maisons individuelles",
      "Extensions et agrandissements",
      "Garages et annexes",
      "Surélévation de toiture",
    ],
  },
  {
    icon: Wrench,
    title: "Rénovation",
    description: "Travaux de rénovation intérieure et extérieure pour moderniser et valoriser votre habitat.",
    features: [
      "Rénovation de façades",
      "Ouverture de murs porteurs",
      "Reprise de structure",
      "Mise aux normes",
    ],
  },
  {
    icon: Home,
    title: "Aménagements extérieurs",
    description: "Création et aménagement d'espaces extérieurs fonctionnels et esthétiques.",
    features: [
      "Terrasses en pierre ou pavés",
      "Murets et clôtures",
      "Allées et chemins",
      "Escaliers extérieurs",
    ],
  },
  {
    icon: Hammer,
    title: "Maçonnerie traditionnelle",
    description: "Techniques traditionnelles pour restaurer et préserver le charme de l'ancien.",
    features: [
      "Murs en pierres apparentes",
      "Joints à la chaux",
      "Restauration du bâti ancien",
      "Enduits traditionnels",
    ],
  },
  {
    icon: Paintbrush,
    title: "Enduits et finitions",
    description: "Application d'enduits intérieurs et extérieurs pour une finition impeccable.",
    features: [
      "Enduits monocouche",
      "Crépis décoratifs",
      "Enduits intérieurs",
      "Ragréage de sols",
    ],
  },
  {
    icon: Layers,
    title: "Gros œuvre",
    description: "Réalisation des fondations et de la structure porteuse de vos constructions.",
    features: [
      "Fondations",
      "Dalles et chapes",
      "Murs porteurs",
      "Planchers",
    ],
  },
];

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

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Nos services
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Des prestations complètes en maçonnerie
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              De la construction neuve à la rénovation, en passant par les aménagements 
              extérieurs, nous mettons notre expertise au service de tous vos projets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                className="bg-card rounded-xl p-8 shadow-soft border border-border/50 hover:shadow-card transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-primary" />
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
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Notre méthode"
            title="Comment nous travaillons"
            description="Un accompagnement de A à Z pour garantir la réussite de votre projet."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              { step: "01", title: "Premier contact", description: "Échange téléphonique ou visite pour comprendre votre projet." },
              { step: "02", title: "Étude & Devis", description: "Analyse technique et devis détaillé, gratuit et sans engagement." },
              { step: "03", title: "Réalisation", description: "Exécution des travaux dans les règles de l'art et le respect des délais." },
              { step: "04", title: "Réception", description: "Visite finale ensemble pour valider la conformité du chantier." },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-display text-2xl font-semibold flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-foreground text-card rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Parlons de votre projet
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Chaque projet est unique. Contactez-nous pour un devis personnalisé 
              et gratuit, adapté à vos besoins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0600000000">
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

export default Services;
