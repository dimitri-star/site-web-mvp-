import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Award, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { company } from "@/data/company";
import { teamPhoto } from "@/data/images";
import realisation1Fallback from "@/assets/realisation-1.jpg";

const values = [
  {
    icon: Shield,
    title: "Conformité",
    description: "Installations conformes aux normes en vigueur (NF C 15-100) avec attestation Consuel.",
  },
  {
    icon: Zap,
    title: "Proximité",
    description: "Entreprise locale depuis 2007, réactive et disponible pour vos projets autour de Montauban.",
  },
  {
    icon: Award,
    title: "Réactivité",
    description: "Interventions rapides et respect des délais pour répondre à vos urgences.",
  },
  {
    icon: Users,
    title: "Pédagogie",
    description: "Nous expliquons simplement les solutions et bénéfices pour vous accompagner dans vos choix.",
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

const APropos = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
                À propos
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
                Votre électricien de confiance depuis 2007
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {company.name} est une entreprise d'électricité générale basée à {company.location}, 
                dans le {company.departmentName}. Depuis {new Date().getFullYear() - company.founded} ans, nous mettons notre savoir-faire 
                au service des particuliers et professionnels de la région.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src={teamPhoto}
                alt="Équipe Gramaglia - 12 professionnels"
                className="rounded-xl shadow-elevated w-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = realisation1Fallback;
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6 text-center">
                Notre histoire
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
                <p>
                  {company.name} est née de la passion pour le métier d'électricien et du désir 
                  de proposer des installations électriques conformes et sécurisées. Fondée en {company.founded}, 
                  notre entreprise s'est construite sur des valeurs essentielles : la conformité aux normes, 
                  la proximité avec nos clients et la réactivité dans nos interventions.
                </p>
                <p>
                  Aujourd'hui, avec une équipe de {company.teamSize} personnes, nous intervenons autour de {company.location} 
                  et dans le {company.departmentName} pour tous types de projets : installation électrique neuve, 
                  rénovation, mise en conformité, courants faibles, chauffage, éclairage et bornes de recharge. 
                  Chaque chantier est pour nous l'occasion de démontrer notre engagement envers la qualité et la conformité.
                </p>
                <p>
                  Notre force réside dans notre capacité à écouter, conseiller et accompagner 
                  nos clients tout au long de leur projet. Nous savons que chaque projet est 
                  unique et mérite une attention particulière. Nous positionnons l'entreprise comme 
                  le partenaire de confiance pour les particuliers et professionnels locaux.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
                Nos valeurs
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                Ce qui nous guide au quotidien
              </h2>
              <p className="text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
                Notre approche repose sur la conformité, la proximité, la réactivité et la pédagogie 
                pour vous accompagner dans tous vos projets électriques.
              </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="bg-card rounded-xl p-8 text-center shadow-soft border border-border/50"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Zone */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
                Zone d'intervention
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Nous intervenons autour de Montauban
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Basés à {company.location} ({company.postalCode}), nous intervenons autour de {company.location} 
                et dans le {company.departmentName} pour tous vos projets électriques :
              </p>
              <ul className="grid grid-cols-2 gap-3 text-foreground/80">
                {[
                  "Montauban",
                  "Castelsarrasin",
                  "Moissac",
                  "Villemur-sur-Tarn",
                  "Nègrepelisse",
                  "Caussade",
                  "Grisolles",
                  "Labastide-Saint-Pierre",
                  "Verdun-sur-Garonne",
                  "Beaumont-de-Lomagne",
                ].map((city) => (
                  <li key={city} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {city}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-secondary/50 rounded-xl p-8 text-center"
            >
              <p className="text-6xl mb-4">📍</p>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                {company.location} ({company.postalCode})
              </h3>
              <p className="text-muted-foreground">
                Siège de l'entreprise<br />
                Zone d'intervention : autour de {company.location}
              </p>
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground">Certifié Consuel & Qualifelec</p>
                <p className="text-xs text-muted-foreground mt-1">Équipe de {company.teamSize} personnes</p>
              </div>
            </motion.div>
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
              Faisons connaissance
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Vous avez un projet ? Contactez-nous pour en discuter. 
              Nous serons ravis de vous rencontrer et de vous conseiller.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Nous contacter
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0563000000">
                  <Phone className="w-5 h-5" />
                  05 63 00 00 00
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default APropos;
