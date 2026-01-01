import { Link } from "react-router-dom";
import { ArrowRight, Phone, Users, Award, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import realisation1 from "@/assets/realisation-1.jpg";

const values = [
  {
    icon: Award,
    title: "Qualité",
    description: "Un travail soigné et des finitions irréprochables, parce que les détails font la différence.",
  },
  {
    icon: Users,
    title: "Écoute",
    description: "Nous prenons le temps de comprendre vos besoins pour vous proposer les meilleures solutions.",
  },
  {
    icon: Heart,
    title: "Confiance",
    description: "Transparence sur les prix, respect des engagements et communication régulière.",
  },
  {
    icon: Clock,
    title: "Fiabilité",
    description: "Ponctualité, respect des délais et chantiers propres, du début à la fin.",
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
                Une entreprise familiale au service de vos projets
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Antunes et Fils est une entreprise de maçonnerie familiale basée à Corbarieu, 
                dans le Tarn-et-Garonne. Depuis plus de 15 ans, nous mettons notre savoir-faire 
                au service des particuliers et professionnels de la région.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src={realisation1}
                alt="Équipe Antunes et Fils"
                className="rounded-xl shadow-elevated w-full"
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
                  L'entreprise Antunes et Fils est née de la passion pour le métier de maçon, 
                  transmise de génération en génération. Fondée il y a plus de 15 ans, notre 
                  entreprise familiale s'est construite sur des valeurs simples mais essentielles : 
                  le travail bien fait, le respect du client et la transparence.
                </p>
                <p>
                  Aujourd'hui, nous intervenons sur l'ensemble du Tarn-et-Garonne et les 
                  départements limitrophes pour tous types de projets : construction neuve, 
                  rénovation, aménagements extérieurs. Chaque chantier est pour nous l'occasion 
                  de démontrer notre engagement envers la qualité.
                </p>
                <p>
                  Notre force réside dans notre capacité à écouter, conseiller et accompagner 
                  nos clients tout au long de leur projet. Nous savons que chaque projet est 
                  unique et mérite une attention particulière.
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
                Nous intervenons dans tout le Tarn-et-Garonne
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Basés à Corbarieu (82), nous intervenons dans un rayon de 50 km, couvrant 
                l'ensemble du département et les zones limitrophes :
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
                Corbarieu (82370)
              </h3>
              <p className="text-muted-foreground">
                Siège de l'entreprise<br />
                Intervention dans un rayon de 50 km
              </p>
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
                <a href="tel:0600000000">
                  <Phone className="w-5 h-5" />
                  06 00 00 00 00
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
