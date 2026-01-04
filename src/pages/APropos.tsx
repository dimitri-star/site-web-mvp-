import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Award } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { company } from "@/data/company";
import { ZoneIntervention } from "@/components/ZoneIntervention";

const cities = [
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
];


const APropos = () => {
  return (
    <Layout>
      {/* Bandeau Hero */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-8">
              À PROPOS
            </h1>
            <Button size="xl" asChild>
              <Link to="/devis">
                Demander un devis
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Notre mission
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
                <p>
                  {company.name} a été créée pour combler un manque sur le marché des électriciens en réunissant 
                  réactivité, expertise et qualité. Notre mission est de proposer des installations électriques conformes, 
                  sécurisées et adaptées aux besoins de nos clients, qu'ils soient particuliers ou professionnels.
                </p>
                <p>
                  Nous mettons l'accent sur la transparence et la compétence, en expliquant clairement nos interventions 
                  et en respectant toujours les normes en vigueur. Chaque projet est traité avec le même niveau d'attention 
                  et de professionnalisme.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Notre histoire
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
                <p>
                  {company.name} a été créée en {company.founded} à {company.location}. L'entreprise est née d'une 
                  insatisfaction personnelle face au manque de réactivité et de transparence dans le secteur de l'électricité. 
                  Nous avons décidé de créer une entreprise qui met l'accent sur la transparence et la compétence.
                </p>
                <p>
                  Aujourd'hui, avec une équipe de {company.teamSize} personnes, nous intervenons autour de {company.location} 
                  et dans le {company.departmentName} pour tous types de projets électriques. Chaque chantier est pour nous 
                  l'occasion de démontrer notre engagement envers la qualité et la conformité.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Nos chiffres clés
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-8 text-center shadow-soft border border-border/50"
            >
              <p className="font-display text-4xl font-semibold text-primary mb-2">500+</p>
              <p className="text-muted-foreground">Clients servis</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-xl p-8 text-center shadow-soft border border-border/50"
            >
              <p className="font-display text-4xl font-semibold text-primary mb-2">119</p>
              <p className="text-muted-foreground">Avis 5 étoiles</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-xl p-8 text-center shadow-soft border border-border/50"
            >
              <p className="font-display text-4xl font-semibold text-primary mb-2">24h</p>
              <p className="text-muted-foreground">Délai moyen pour un devis</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Zones d'intervention */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Le Secteur
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Notre zone d'intervention
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <ZoneIntervention cities={cities} />
          </motion.div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Un projet en tête ?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit.
            </p>
            <Button size="xl" asChild>
              <Link to="/devis">
                Demander un devis
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Partenaires/Certifications */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Nous sommes certifiés
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Nos qualifications
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-8 shadow-card border border-border/50 text-center"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <Shield className="w-12 h-12 text-primary" />
                <Award className="w-12 h-12 text-primary" />
              </div>
              <p className="font-display text-xl font-semibold text-foreground mb-2">Consuel</p>
              <p className="text-sm text-muted-foreground">Qualifelec</p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default APropos;
