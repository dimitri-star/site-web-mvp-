import { Link } from "react-router-dom";
import { Star, ArrowRight, Phone, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";

const reviews = [
  {
    name: "Marie-Claire L.",
    content: "Travail soigné et équipe très à l'écoute. Ils ont su comprendre nos besoins et proposer des solutions adaptées. Le chantier a été impeccable du début à la fin. Je recommande vivement !",
    rating: 5,
    date: "Novembre 2024",
    project: "Rénovation de façade",
  },
  {
    name: "Jean-Pierre M.",
    content: "Entreprise sérieuse, délais respectés et finitions impeccables. C'est la deuxième fois que je fais appel à eux, toujours aussi satisfait. Le devis était précis et respecté.",
    rating: 5,
    date: "Septembre 2024",
    project: "Extension de garage",
  },
  {
    name: "Sophie et Marc D.",
    content: "Rénovation de notre façade réalisée avec professionnalisme. Le résultat est superbe et le chantier a été propre du début à la fin. Très bonne communication tout au long des travaux.",
    rating: 5,
    date: "Juillet 2024",
    project: "Rénovation extérieure",
  },
  {
    name: "François B.",
    content: "Excellente prestation pour la construction de notre terrasse. L'équipe est ponctuelle, professionnelle et le travail est de grande qualité. Le rapport qualité-prix est très bon.",
    rating: 5,
    date: "Juin 2024",
    project: "Terrasse en pavés",
  },
  {
    name: "Catherine R.",
    content: "Nous avons fait appel à Antunes et Fils pour la réfection de notre mur de clôture. Travail impeccable, équipe sympathique et respectueuse des délais. Je recommande sans hésitation.",
    rating: 5,
    date: "Mai 2024",
    project: "Muret de clôture",
  },
  {
    name: "Pierre et Isabelle T.",
    content: "Très satisfaits de la construction de notre extension. L'équipe a été à l'écoute de nos besoins et les finitions sont parfaites. Un grand professionnalisme.",
    rating: 5,
    date: "Avril 2024",
    project: "Extension maison",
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

const Avis = () => {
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
              Avis clients
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Ce que disent nos clients
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              La satisfaction de nos clients est notre plus grande fierté. 
              Découvrez leurs témoignages authentiques.
            </p>

            {/* Rating summary */}
            <div className="inline-flex items-center gap-4 bg-card rounded-xl p-6 shadow-card">
              <div className="text-center pr-6 border-r border-border">
                <p className="font-display text-4xl font-semibold text-primary">5.0</p>
                <div className="flex gap-0.5 justify-center my-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">sur Google</p>
              </div>
              <div className="text-left">
                <p className="font-display text-2xl font-semibold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">clients satisfaits</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                variants={fadeInUp}
                className="bg-card rounded-xl p-8 shadow-soft border border-border/50 relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating ? "fill-primary text-primary" : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/80 leading-relaxed mb-6">
                  "{review.content}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border/50">
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.project}</p>
                  <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Google Review CTA */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Vous êtes client ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Votre avis compte pour nous. N'hésitez pas à partager votre expérience 
              sur Google pour aider d'autres personnes dans leur choix.
            </p>
            <Button size="lg" variant="outline" asChild>
              <a href="https://g.page/r/electricien-gramaglia" target="_blank" rel="noopener noreferrer">
                Laisser un avis Google
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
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
              Rejoignez nos clients satisfaits
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Confiez-nous votre projet et bénéficiez du même niveau de qualité 
              et d'attention que nos clients précédents.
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

export default Avis;
