import { Link } from "react-router-dom";
import { Phone, ArrowRight, Star, Building, Wrench, Home, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import heroImage from "@/assets/hero-masonry.jpg";
import realisation1 from "@/assets/realisation-1.jpg";
import realisation2 from "@/assets/realisation-2.jpg";
import realisation3 from "@/assets/realisation-3.jpg";

const services = [
  {
    icon: Building,
    title: "Construction neuve",
    description: "Nous réalisons vos projets de construction de A à Z : maisons individuelles, extensions, garages.",
  },
  {
    icon: Wrench,
    title: "Rénovation",
    description: "Rénovation complète ou partielle de votre habitat : murs, façades, ouvertures, reprises structurelles.",
  },
  {
    icon: Home,
    title: "Aménagements extérieurs",
    description: "Terrasses, murets, clôtures, allées pavées : valorisez vos espaces extérieurs.",
  },
];

const testimonials = [
  {
    name: "Marie-Claire L.",
    content: "Travail soigné et équipe très à l'écoute. Ils ont su comprendre nos besoins et proposer des solutions adaptées. Je recommande vivement !",
    rating: 5,
    date: "Novembre 2024",
  },
  {
    name: "Jean-Pierre M.",
    content: "Entreprise sérieuse, délais respectés et finitions impeccables. C'est la deuxième fois que je fais appel à eux, toujours aussi satisfait.",
    rating: 5,
    date: "Septembre 2024",
  },
  {
    name: "Sophie et Marc D.",
    content: "Rénovation de notre façade réalisée avec professionnalisme. Le résultat est superbe et le chantier a été propre du début à la fin.",
    rating: 5,
    date: "Juillet 2024",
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
      staggerChildren: 0.15,
    },
  },
};

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Artisan maçon au travail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-card/10 backdrop-blur-sm border border-card/20 rounded-full px-4 py-2 mb-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-card text-sm font-medium">5.0 sur Google</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-card leading-tight mb-6"
            >
              Votre maçon de confiance à Corbarieu
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-card/80 leading-relaxed mb-8"
            >
              Entreprise familiale, nous mettons notre savoir-faire au service de vos projets 
              de construction et rénovation. Travail soigné, écoute et transparence.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Demander un devis gratuit
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0600000000">
                  <Phone className="w-5 h-5" />
                  Nous appeler
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-card/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-card rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Trust indicators */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              { value: "15+", label: "Années d'expérience" },
              { value: "200+", label: "Projets réalisés" },
              { value: "100%", label: "Clients satisfaits" },
              { value: "82", label: "Tarn-et-Garonne" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-3xl md:text-4xl font-semibold text-primary">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Nos services"
            title="Un savoir-faire complet en maçonnerie"
            description="De la construction neuve à la rénovation, nous vous accompagnons dans tous vos projets avec rigueur et professionnalisme."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={fadeInUp}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">
                Voir tous nos services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Realisations Section */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Nos réalisations"
            title="Des projets dont nous sommes fiers"
            description="Découvrez quelques-uns de nos chantiers récents, témoins de notre engagement qualité."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { img: realisation1, title: "Maison en pierre", location: "Montauban (82)" },
              { img: realisation2, title: "Rénovation intérieure", location: "Corbarieu (82)" },
              { img: realisation3, title: "Terrasse pavée", location: "Villemur (31)" },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                variants={fadeInUp}
                className="group relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-xl font-semibold text-card">
                    {project.title}
                  </h3>
                  <p className="text-card/70 text-sm">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button variant="outline" size="lg" asChild>
              <Link to="/realisations">
                Voir toutes nos réalisations
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Avis clients"
            title="Ce que disent nos clients"
            description="La satisfaction de nos clients est notre meilleure récompense. Découvrez leurs témoignages."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.name} variants={fadeInUp}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button variant="outline" size="lg" asChild>
              <Link to="/avis">
                Voir tous les avis
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why us Section */}
      <section className="py-20 md:py-28 bg-foreground text-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
                Pourquoi nous choisir
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Une entreprise familiale à votre écoute
              </h2>
              <p className="text-card/70 text-lg leading-relaxed mb-8">
                Chez Antunes et Fils, nous croyons que chaque projet mérite une attention 
                particulière. Notre approche repose sur trois piliers fondamentaux.
              </p>

              <ul className="space-y-4">
                {[
                  "Travail soigné et finitions impeccables",
                  "Écoute et conseil personnalisé",
                  "Devis détaillé et transparent",
                  "Respect des délais annoncés",
                  "Chantier propre et sécurisé",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-card/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={realisation1}
                alt="Réalisation Antunes et Fils"
                className="rounded-lg shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-elevated">
                <p className="font-display text-3xl font-semibold">5.0</p>
                <div className="flex gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary-foreground text-primary-foreground" />
                  ))}
                </div>
                <p className="text-sm text-primary-foreground/80">sur Google</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Un projet en tête ?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Parlons-en ensemble. Nous vous proposons un devis gratuit et sans engagement 
              pour tous vos projets de maçonnerie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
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

export default Index;
