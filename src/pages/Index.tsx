import { Link } from "react-router-dom";
import { Phone, ArrowRight, Shield, Award, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { mainServices } from "@/data/services";
import { company } from "@/data/company";
import { heroImage, realisationImages, teamPhoto } from "@/data/images";
// Fallback vers les anciennes images si les nouvelles n'existent pas
import heroImageFallback from "@/assets/hero-masonry.jpg";
import realisation1Fallback from "@/assets/realisation-1.jpg";
import realisation2Fallback from "@/assets/realisation-2.jpg";
import realisation3Fallback from "@/assets/realisation-3.jpg";

const featuredServices = mainServices.slice(0, 4);

const testimonials = [
  {
    name: "Marie-Claire L.",
    content: "Installation électrique complète réalisée avec professionnalisme. L'équipe a su nous conseiller et respecter les normes. Installation conforme Consuel. Je recommande !",
    rating: 5,
    date: "Novembre 2024",
  },
  {
    name: "Jean-Pierre M.",
    content: "Rénovation électrique de notre maison. Travail soigné, respect des délais et mise en conformité parfaite. Entreprise sérieuse et réactive. Très satisfait.",
    rating: 5,
    date: "Septembre 2024",
  },
  {
    name: "Sophie et Marc D.",
    content: "Installation d'une borne de recharge pour notre véhicule électrique. Intervention rapide, installation propre et conforme. Excellent service.",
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
            alt="Équipe Gramaglia - 12 professionnels de l'électricité"
            className="w-full h-full object-cover"
            loading="eager"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = heroImageFallback;
            }}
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
              className="inline-flex items-center gap-3 bg-card/10 backdrop-blur-sm border border-card/20 rounded-full px-4 py-2 mb-6"
            >
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-card text-sm font-medium">Certifié Consuel & Qualifelec</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-card leading-tight mb-6"
            >
              Électricité générale à Montauban depuis 2007
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-card/80 leading-relaxed mb-8"
            >
              Installation neuve, rénovation, mise en conformité, domotique et bornes de recharge. 
              Une équipe de 12 professionnels à votre service pour tous vos projets électriques.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/services">
                  Découvrir nos services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0563000000">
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
              { value: "Depuis 2007", label: "Présence locale" },
              { value: "12", label: "Personnes" },
              { value: "200+", label: "Installations" },
              { value: "Montauban", label: "Zone d'intervention" },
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
            title="Des solutions électriques complètes"
            description="De l'installation neuve à la domotique, en passant par la mise en conformité et les bornes de recharge, nous couvrons tous vos besoins électriques."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredServices.map((service) => (
              <motion.div key={service.id} variants={fadeInUp}>
                <ServiceCard 
                  icon={service.icon}
                  title={service.title}
                  description={service.shortDescription}
                />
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
              { img: realisationImages.installationNeuve, imgFallback: realisation1Fallback, title: "Installation électrique neuve", location: "Montauban (82)" },
              { img: realisationImages.miseEnConformite, imgFallback: realisation2Fallback, title: "Mise en conformité", location: "Montauban (82)" },
              { img: realisationImages.borneVE, imgFallback: realisation3Fallback, title: "Borne de recharge VE", location: "Montauban (82)" },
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
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (project.imgFallback) {
                      target.src = project.imgFallback;
                    }
                  }}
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
                Votre partenaire de confiance depuis 2007
              </h2>
              <p className="text-card/70 text-lg leading-relaxed mb-8">
                Chez Gramaglia, nous positionnons l'entreprise comme le partenaire de confiance 
                pour les particuliers et professionnels locaux. Notre approche repose sur la conformité, 
                la proximité et la réactivité.
              </p>

              <ul className="space-y-4">
                {[
                  "Installations conformes aux normes (Consuel)",
                  "Certifications Qualifelec",
                  "Réactivité et intervention rapide",
                  "Proximité locale autour de Montauban",
                  "Équipe de 12 personnes expérimentées",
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
                src={teamPhoto}
                alt="Équipe Gramaglia - 12 professionnels"
                className="rounded-lg shadow-elevated w-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = realisation1Fallback;
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-elevated">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5" />
                  <Award className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold">Consuel</p>
                <p className="text-xs text-primary-foreground/80">Qualifelec</p>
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
              pour tous vos projets électriques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">
                  Nous contacter
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a href={company.phoneHref}>
                  <Phone className="w-5 h-5" />
                  {company.phone}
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
