import { Link } from "react-router-dom";
import { Shield, Camera, DoorOpen, Home, Bell, ArrowRight, Phone, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";
import { serviceImages } from "@/data/images";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const CourantsFaibles = () => {
  const subServices = [
    {
      id: "interphonie-videosurveillance",
      icon: Camera,
      title: "Interphonie / Vidéo-surveillance",
      description: "Surveillez et contrôlez vos accès avec des solutions professionnelles. Angle sécurité & tranquillité d'esprit.",
      features: [
        "Interphonie audio et vidéo",
        "Vidéosurveillance IP",
        "Enregistrement et visionnage à distance",
        "Solutions pour particuliers et professionnels",
      ],
      cta: "Parler à un expert sécurité",
      image: serviceImages.courantsFaibles.interphonie,
    },
    {
      id: "motorisation-portail",
      icon: DoorOpen,
      title: "Motorisation de portail",
      description: "Automatisez vos accès pour plus de confort et de sûreté. Angle pratique + valorisation de la qualité des marques.",
      features: [
        "Motorisation portail battant",
        "Motorisation portail coulissant",
        "Télécommande et ouverture à distance",
        "Marques reconnues",
      ],
      cta: "Étudier mon projet portail",
      image: serviceImages.courantsFaibles.portail,
    },
    {
      id: "domotique",
      icon: Home,
      title: "Domotique",
      description: "Votre maison obéit au doigt et à l'œil. Angle innovation accessible, mettant l'accent sur la simplicité.",
      features: [
        "Gestion de l'éclairage",
        "Contrôle du chauffage",
        "Volets roulants connectés",
        "Pilotage à distance",
      ],
      cta: "Découvrir la domotique",
      image: serviceImages.courantsFaibles.domotique,
    },
    {
      id: "alarme",
      icon: Bell,
      title: "Alarme",
      description: "Protégez ce qui compte le plus. Angle émotionnel (famille, patrimoine).",
      features: [
        "Alarme intrusion",
        "Détection incendie",
        "Télésurveillance",
        "Transmission d'alarme",
      ],
      cta: "Obtenir un diagnostic sécurité",
      image: serviceImages.courantsFaibles.alarme,
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={serviceImages.courantsFaibles.hero}
            alt="Courants faibles"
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
              Courants faibles
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Solutions complètes pour la sécurité et le confort
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              De l'alarme à la domotique, en passant par la vidéosurveillance et la motorisation, 
              nous vous accompagnons dans vos projets de courants faibles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sub-services */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          {subServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`mb-20 last:mb-0 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} grid lg:grid-cols-2 gap-12 items-center`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      {service.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className="bg-primary/5 rounded-xl aspect-square relative overflow-hidden group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 z-0"
                    onLoad={(e) => {
                      // Masquer l'icône de fallback si l'image se charge
                      const fallback = document.getElementById(`icon-fallback-${service.id}`);
                      if (fallback) fallback.style.display = 'none';
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      // Afficher l'icône de fallback
                      const fallback = document.getElementById(`icon-fallback-${service.id}`);
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  {/* Fallback icône si l'image n'existe pas */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center bg-primary/5 z-0" 
                    id={`icon-fallback-${service.id}`}
                    style={{ display: 'none' }}
                  >
                    <Icon className="w-32 h-32 text-primary/30" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent pointer-events-none z-[1]" />
                  <div className="absolute bottom-4 left-4 right-4 z-[2]">
                    <div className="bg-card/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <h3 className="font-display text-lg font-semibold text-foreground">{service.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="Pourquoi nous choisir"
            title="Expertise en courants faibles"
            description="Des solutions professionnelles adaptées à vos besoins"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Solutions professionnelles",
                description: "Matériel de qualité professionnelle pour une fiabilité optimale.",
              },
              {
                icon: CheckCircle,
                title: "Installation certifiée",
                description: "Installation réalisée par des professionnels qualifiés et certifiés.",
              },
              {
                icon: Home,
                title: "Accompagnement personnalisé",
                description: "Conseil et accompagnement adaptés à votre projet et vos besoins.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-xl p-8 shadow-soft border border-border/50 text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </motion.div>
              );
            })}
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
              Un projet de courants faibles ?
            </h2>
            <p className="text-card/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé.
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

export default CourantsFaibles;

