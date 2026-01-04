import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { company } from "@/data/company";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [consentRGPD, setConsentRGPD] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!consentRGPD) {
      toast({
        title: "Consentement requis",
        description: "Veuillez accepter le traitement de vos données pour continuer.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
  };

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
              Contact
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Parlons de votre projet
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Une question, un projet en tête ? Contactez-nous par téléphone 
              ou via le formulaire ci-dessous. Nous vous répondons rapidement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                  Nos coordonnées
                </h2>
                
                <div className="space-y-6">
                  <a
                    href="tel:0563000000"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Téléphone</p>
                      <p className="text-primary font-medium text-lg">05 63 00 00 00</p>
                      <p className="text-sm text-muted-foreground">Appel direct ou SMS</p>
                    </div>
                  </a>

                  <a
                    href="mailto:contact@electricien-gramaglia.fr"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <p className="text-primary font-medium">contact@electricien-gramaglia.fr</p>
                      <p className="text-sm text-muted-foreground">Réponse sous 24h</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Adresse</p>
                      <p className="text-muted-foreground">Montauban (82000)</p>
                      <p className="text-sm text-muted-foreground">Tarn-et-Garonne</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Horaires</p>
                      <p className="text-muted-foreground">Lun - Ven : 8h - 18h</p>
                      <p className="text-sm text-muted-foreground">Sam : sur rendez-vous</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick call CTA */}
              <div className="bg-primary rounded-xl p-6 text-primary-foreground">
                <h3 className="font-display text-xl font-semibold mb-2">
                  Besoin d'une réponse rapide ?
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  Appelez-nous directement pour discuter de votre projet.
                </p>
                <Button variant="secondary" size="lg" className="w-full" asChild>
                  <a href="tel:0563000000">
                    <Phone className="w-5 h-5" />
                    Appeler maintenant
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-xl p-8 shadow-card border border-border/50">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                  Demande de devis gratuit
                </h2>
                <p className="text-muted-foreground mb-8">
                  Décrivez votre projet et nous vous recontacterons rapidement.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                      Message envoyé !
                    </h3>
                    <p className="text-muted-foreground">
                      Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Jean Dupont"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="06 00 00 00 00"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="jean.dupont@email.fr"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Commune du projet</Label>
                      <Input
                        id="location"
                        name="location"
                        placeholder="Montauban, Corbarieu..."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet *</Label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="electricite-generale">Électricité générale</option>
                        <option value="courants-faibles">Courants faibles</option>
                        <option value="chauffage">Chauffage & Climatisation</option>
                        <option value="eclairage">Éclairage / Relamping</option>
                        <option value="borne-ve">Borne de recharge VE</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="project">Type de projet *</Label>
                      <select
                        id="project"
                        name="project"
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Sélectionnez un type de projet</option>
                        <option value="installation-neuve">Installation neuve</option>
                        <option value="renovation">Rénovation</option>
                        <option value="mise-en-conformite">Mise en conformité</option>
                        <option value="mise-en-securite">Mise en sécurité</option>
                        <option value="depannage">Dépannage</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Description du projet *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Décrivez votre projet : type de travaux, surface, délais souhaités..."
                        rows={5}
                        required
                      />
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                      <Checkbox
                        id="consent-rgpd"
                        checked={consentRGPD}
                        onCheckedChange={(checked) => setConsentRGPD(checked === true)}
                        className="mt-1"
                      />
                      <Label
                        htmlFor="consent-rgpd"
                        className="text-sm text-foreground/80 leading-relaxed cursor-pointer"
                      >
                        J'accepte que mes données personnelles soient traitées par {company.name} 
                        dans le cadre de ma demande de contact. Ces données seront utilisées uniquement 
                        pour répondre à ma demande et ne seront pas transmises à des tiers. 
                        Conformément au RGPD, je dispose d'un droit d'accès, de rectification et 
                        de suppression de mes données. *
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting || !consentRGPD}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          Envoyer ma demande
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-3xl font-semibold text-foreground mb-4">
              Notre zone d'intervention
            </h2>
            <p className="text-muted-foreground">
              Nous intervenons autour de Montauban et dans tout le Tarn-et-Garonne.
            </p>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-muted rounded-xl overflow-hidden aspect-[2/1]">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dRWTGQxEwl0Fng&q=${encodeURIComponent(`${company.location} ${company.postalCode}`)}`}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
