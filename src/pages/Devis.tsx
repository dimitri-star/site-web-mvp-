import { useState } from "react";
import { Phone, Mail, Send, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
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

const Devis = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [consentRGPD, setConsentRGPD] = useState(false);
  const maxLength = 180;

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
    
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    
    setMessage("");
    setConsentRGPD(false);
  };

  const handleFileUpload = () => {
    // Simulate file upload
    toast({
      title: "Photo ajoutée",
      description: "Vous pouvez joindre une photo pour illustrer votre demande.",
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
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4">
              VOTRE DEVIS
            </h1>
            <p className="text-muted-foreground text-lg">
              Contactez-nous
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coordonnées */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Dirigeant</p>
              <p className="font-semibold text-foreground">{company.shortName}</p>
            </div>
            <div>
              <a
                href={company.phoneHref}
                className="flex items-center justify-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold">{company.phone}</span>
              </a>
            </div>
            <div>
              <a
                href={company.emailHref}
                className="flex items-center justify-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="font-semibold text-sm">{company.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-8 shadow-card border border-border/50"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="message">Saisissez votre message…</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Décrivez votre projet en quelques mots..."
                    rows={4}
                    maxLength={maxLength}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {message.length}/{maxLength} caractères
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photo">Photo (facultatif)</Label>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleFileUpload}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Joindre une photo
                  </Button>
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
                    dans le cadre de ma demande de devis. Conformément au RGPD, je dispose d'un 
                    droit d'accès, de rectification et de suppression de mes données. *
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
                      Envoyer le message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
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
    </Layout>
  );
};

export default Devis;

