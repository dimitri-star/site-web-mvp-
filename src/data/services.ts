import { LucideIcon } from "lucide-react";
import { Zap, Shield, Home, Thermometer, Lightbulb, Car } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  href: string;
  features: string[];
  cta: string;
}

export const mainServices: Service[] = [
  {
    id: "electricite-generale",
    title: "Électricité générale",
    shortDescription: "Installation neuve, rénovation, mise en conformité et mise en sécurité",
    description: "De la conception de vos installations neuves à la rénovation, nous assurons sécurité, conformité et confort. Nos interventions couvrent tous vos besoins électriques avec une attention particulière aux normes en vigueur.",
    icon: Zap,
    href: "/services/electricite-generale",
    features: [
      "Installation électrique neuve",
      "Rénovation complète",
      "Mise en conformité",
      "Mise en sécurité",
      "Attestation Consuel",
    ],
    cta: "Demander un devis pour vos travaux électriques",
  },
  {
    id: "courants-faibles",
    title: "Courants faibles",
    shortDescription: "Interphonie, vidéosurveillance, motorisation portail, domotique, alarme",
    description: "Solutions complètes pour la sécurité et le confort de votre habitat ou entreprise. De l'alarme à la domotique, nous vous accompagnons dans vos projets de courants faibles.",
    icon: Shield,
    href: "/services/courants-faibles",
    features: [
      "Interphonie et vidéosurveillance",
      "Motorisation de portail",
      "Domotique",
      "Alarme",
      "Solutions professionnelles",
    ],
    cta: "Parler à un expert sécurité",
  },
  {
    id: "chauffage-climatisation",
    title: "Chauffage & Climatisation",
    shortDescription: "Solutions électriques pour votre confort toute l'année",
    description: "Des solutions efficaces pour votre confort toute l'année. Chauffage électrique, radiateurs et climatisation : nous vous proposons des installations adaptées à vos besoins.",
    icon: Thermometer,
    href: "/services/chauffage-climatisation",
    features: [
      "Chauffage électrique",
      "Radiateurs",
      "Climatisation",
      "Économies d'énergie",
      "Confort optimal",
    ],
    cta: "Comparer nos solutions de chauffage",
  },
  {
    id: "eclairage",
    title: "Éclairage / Relamping",
    shortDescription: "Éclairage LED et projets de relamping pour économiser l'énergie",
    description: "Éclairez mieux, dépensez moins. Nous vous accompagnons dans vos projets d'éclairage LED et de relamping pour améliorer votre confort tout en réduisant votre consommation.",
    icon: Lightbulb,
    href: "/services/eclairage",
    features: [
      "Éclairage LED",
      "Relamping",
      "Économies d'énergie",
      "Performance",
      "ROI optimisé",
    ],
    cta: "Évaluer mon projet d'éclairage",
  },
  {
    id: "borne-recharge-ve",
    title: "Borne de recharge VE",
    shortDescription: "Installation de bornes pour véhicules électriques",
    description: "Rechargez votre véhicule à domicile ou au travail en toute sécurité. Installation de bornes de recharge pour particuliers et entreprises, conforme aux normes en vigueur.",
    icon: Car,
    href: "/services/borne-recharge-ve",
    features: [
      "Installation résidentielle",
      "Installation professionnelle",
      "Conformité normes",
      "Sécurité garantie",
      "Future-proof",
    ],
    cta: "Installer ma borne",
  },
];


