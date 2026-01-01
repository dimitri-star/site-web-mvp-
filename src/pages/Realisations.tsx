import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import realisation1 from "@/assets/realisation-1.jpg";
import realisation2 from "@/assets/realisation-2.jpg";
import realisation3 from "@/assets/realisation-3.jpg";

const projects = [
  {
    id: 1,
    img: realisation1,
    title: "Installation électrique neuve",
    category: "Installation neuve",
    location: "Montauban (82)",
    description: "Installation électrique complète d'une maison neuve avec tableau de répartition, prises et éclairages conformes aux normes NF C 15-100. Attestation Consuel obtenue.",
  },
  {
    id: 2,
    img: realisation2,
    title: "Mise en conformité",
    category: "Mise en conformité",
    location: "Montauban (82)",
    description: "Mise en conformité complète d'une installation électrique ancienne avec remplacement du tableau, ajout de protection différentielle et mise à la terre conforme.",
  },
  {
    id: 3,
    img: realisation3,
    title: "Borne de recharge VE",
    category: "Borne VE",
    location: "Montauban (82)",
    description: "Installation d'une borne de recharge pour véhicule électrique en résidentiel avec puissance 7,4 kW, conforme aux normes NF EN 61851.",
  },
  {
    id: 4,
    img: realisation1,
    title: "Rénovation électrique complète",
    category: "Rénovation",
    location: "Castelsarrasin (82)",
    description: "Rénovation électrique complète d'une maison avec remplacement de l'installation, nouveau tableau et mise aux normes. Installation sécurisée et conforme.",
  },
  {
    id: 5,
    img: realisation2,
    title: "Installation domotique",
    category: "Domotique",
    location: "Montauban (82)",
    description: "Installation d'un système domotique complet : éclairage connecté, volets roulants automatisés, gestion du chauffage et pilotage à distance.",
  },
  {
    id: 6,
    img: realisation3,
    title: "Relamping LED professionnel",
    category: "Éclairage",
    location: "Moissac (82)",
    description: "Remplacement complet de l'éclairage d'un commerce par des solutions LED performantes. Réduction de 75% de la consommation d'énergie.",
  },
];

const categories = ["Tous", "Installation neuve", "Rénovation", "Mise en conformité", "Domotique", "Borne VE", "Éclairage"];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Realisations = () => {
  const [filter, setFilter] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = filter === "Tous" 
    ? projects 
    : projects.filter(p => p.category === filter);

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
              Nos réalisations
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Découvrez nos chantiers électriques
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Chaque projet est unique et témoigne de notre engagement pour la qualité et la conformité. 
              Voici quelques exemples de nos réalisations récentes dans la région de Montauban.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-block px-2 py-1 bg-primary text-primary-foreground text-xs rounded mb-2">
                      {project.category}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-card">
                      {project.title}
                    </h3>
                    <p className="text-card/70 text-sm">{project.location}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-2xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-foreground/50 text-card flex items-center justify-center hover:bg-foreground/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-4">
                  {selectedProject.category}
                </span>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {selectedProject.title}
                </h2>
                <p className="text-muted-foreground mb-4">{selectedProject.location}</p>
                <p className="text-foreground/80 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <Button asChild>
                    <Link to="/contact">
                      Un projet similaire ?
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Votre projet pourrait être le prochain
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis gratuit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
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

export default Realisations;
