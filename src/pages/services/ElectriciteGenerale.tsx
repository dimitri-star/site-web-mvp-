import { Link } from "react-router-dom";
import { Zap, ArrowRight, Phone, CheckCircle, Shield, FileCheck } from "lucide-react";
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

const ElectriciteGenerale = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={serviceImages.electriciteGenerale.hero}
            alt="Installation électrique"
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
              Électricité générale
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              De la conception à la mise en conformité
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              De la conception de vos installations neuves à la rénovation, nous assurons sécurité, 
              conformité et confort. Angle pédagogique, expliquant les étapes et l'importance du Consuel.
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
                Maîtrise du métier et des normes
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Que vous construisiez une maison neuve, rénoviez votre habitat ou souhaitiez mettre 
                votre installation en conformité, nous vous accompagnons à chaque étape de votre projet électrique.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nos interventions respectent strictement les normes en vigueur (NF C 15-100) et nous 
                garantissons l'obtention de l'attestation Consuel pour toutes vos installations neuves.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-xl p-8 relative overflow-hidden min-h-[400px]"
            >
              <img
                src={serviceImages.electriciteGenerale.thumbnail}
                alt="Tableau électrique - Installation électrique"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
              <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">Installations conformes</h3>
                  <p className="text-muted-foreground">Normes NF C 15-100</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Tableau électrique aux normes",
                  "Protection différentielle",
                  "Mise à la terre conforme",
                  "Attestation Consuel",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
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
            title="Un savoir-faire complet"
            description="Nous couvrons tous vos besoins en électricité générale"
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
                icon: Zap,
                title: "Installation électrique neuve",
                description: "Conception et réalisation complète de votre installation électrique pour maison neuve, extension ou rénovation complète.",
                features: [
                  "Schéma électrique",
                  "Tableau de répartition",
                  "Prises et éclairages",
                  "Attestation Consuel",
                ],
              },
              {
                icon: FileCheck,
                title: "Rénovation électrique",
                description: "Modernisation de votre installation existante pour améliorer sécurité, confort et conformité.",
                features: [
                  "Mise aux normes",
                  "Remplacement tableau",
                  "Ajout de circuits",
                  "Mise en sécurité",
                ],
              },
              {
                icon: Shield,
                title: "Mise en conformité",
                description: "Mise en conformité de votre installation électrique selon les normes NF C 15-100 en vigueur.",
                features: [
                  "Diagnostic complet",
                  "Mise aux normes",
                  "Protection différentielle",
                  "Attestation de conformité",
                ],
              },
              {
                icon: CheckCircle,
                title: "Mise en sécurité",
                description: "Interventions d'urgence et mises en sécurité pour garantir la protection des personnes et des biens.",
                features: [
                  "Diagnostic sécurité",
                  "Intervention rapide",
                  "Protection des personnes",
                  "Conformité réglementaire",
                ],
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  className="bg-card rounded-xl p-8 shadow-soft border border-border/50 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 overflow-hidden rounded-xl">
                    <img
                      src={serviceImages.electriciteGenerale.thumbnail}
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

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Notre processus"
            title="Comment nous procédons"
            description="Un accompagnement complet pour garantir la conformité de votre installation"
          />

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Diagnostic", description: "Visite sur site pour analyser vos besoins et l'existant." },
              { step: "02", title: "Devis détaillé", description: "Devis gratuit avec explication des travaux et normes applicables." },
              { step: "03", title: "Réalisation", description: "Exécution des travaux dans les règles de l'art et respect des normes." },
              { step: "04", title: "Attestation Consuel", description: "Obtention de l'attestation de conformité pour installations neuves." },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-display text-2xl font-semibold flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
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
              Demander un devis pour vos travaux électriques
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit et détaillé.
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

export default ElectriciteGenerale;

