import { Link } from "react-router-dom";
import { Zap, ArrowRight, Phone, CheckCircle, Shield, Plug, Lightbulb, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { ZoneIntervention } from "@/components/ZoneIntervention";
import { company } from "@/data/company";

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


const ElectriciteGenerale = () => {
  return (
    <Layout>
      {/* Entête */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-8">
              ÉLECTRICITÉ GÉNÉRALE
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

      {/* Produits sur lesquels on intervient */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Produits sur lesquels on intervient
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Settings,
                title: "Tableau électrique",
                description: "Découvrez notre offre d'installation, dépannage et maintenance de votre tableau électrique.",
              },
              {
                icon: Plug,
                title: "Prise",
                description: "Nous traitons toutes demandes d'installation, dépannage et maintenance de prises électriques.",
              },
              {
                icon: Zap,
                title: "Interrupteur",
                description: "Installation et remplacement d'interrupteurs pour améliorer votre confort et sécurité.",
              },
              {
                icon: Lightbulb,
                title: "Éclairage",
                description: "Solutions d'éclairage complètes pour tous vos besoins en éclairage intérieur et extérieur.",
              },
            ].map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-soft border border-border/50 text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{product.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notre expertise */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Notre expertise
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Nous assurons l'installation, l'entretien et le dépannage des systèmes électriques avec réactivité 
                et certifications. Nos interventions respectent strictement les normes en vigueur (NF C 15-100) et nous 
                garantissons l'obtention de l'attestation Consuel pour toutes vos installations neuves.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Shield className="w-8 h-8 text-primary" />
                <p className="text-foreground font-semibold">Certifié Consuel & Qualifelec</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nos services de chauffage */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Nos services d'électricité générale
            </h2>
            <p className="text-muted-foreground mt-4">
              Ces interventions s'appliquent à toutes les catégories citées ci-dessus
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Installation",
                description: "Installation complète de vos équipements électriques selon les normes en vigueur.",
                icon: Zap,
              },
              {
                title: "Dépannage",
                description: "Intervention rapide pour résoudre vos problèmes électriques et rétablir le courant.",
                icon: Settings,
              },
              {
                title: "Maintenance",
                description: "Entretien régulier de vos installations pour garantir leur bon fonctionnement.",
                icon: Shield,
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-8 shadow-soft border border-border/50 text-center"
                >
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </motion.div>
              );
            })}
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

      {/* Lien vers devis */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button size="xl" asChild>
              <Link to="/devis">
                Demander un devis
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ElectriciteGenerale;

