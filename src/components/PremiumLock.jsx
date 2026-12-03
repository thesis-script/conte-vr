import { Link } from "react-router-dom";
import { Crown, Lock, Hourglass, CloudUpload, XCircle } from "lucide-react";
import StudentLayout from "./StudentLayout";

const CONTENT = {
  none: {
    icon: Lock,
    title: "Conte réservé aux abonnés",
    text: "Abonne-toi à ce conte pour y accéder. Ton enseignant devra valider ta demande.",
    cta: "S'abonner à ce conte",
  },
  rejected: {
    icon: XCircle,
    title: "Demande refusée",
    text: "Ton enseignant a refusé ta demande d'abonnement à ce conte. Tu peux envoyer une nouvelle demande.",
    cta: "Refaire une demande",
  },
  pending: {
    icon: Hourglass,
    title: "Demande en attente",
    text: "Ta demande d'abonnement a bien été envoyée. Tu recevras une notification dès que ton enseignant l'aura acceptée ou refusée.",
  },
  approved: {
    icon: CloudUpload,
    title: "Bientôt en ligne",
    text: "Ton abonnement a été accepté ! Ce conte est en cours de mise en ligne : il sera disponible très bientôt.",
  },
};

// Écran affiché quand un élève ouvre un conte premium auquel il n'a pas (encore) accès.
export default function PremiumLock({ story, status }) {
  const c = CONTENT[status] || CONTENT.none;
  const Icon = c.icon;

  return (
    <StudentLayout>
      <div className="max-w-md mx-auto px-5 py-20 text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <span
            className={`text-6xl flex items-center justify-center w-full h-full rounded-3xl bg-royal/8 ${
              status === "approved" ? "" : "grayscale"
            }`}
          >
            {story.cover}
          </span>
          <span className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-terracotta flex items-center justify-center shadow-glow">
            <Icon size={18} className="text-navy" />
          </span>
        </div>
        <span className="text-xs uppercase tracking-wider text-bright font-mono">{story.title}</span>
        <h1 className="font-display text-2xl text-navy mt-1 mb-2">{c.title}</h1>
        <p className="text-navy/60 mb-8">{c.text}</p>
        <div className="flex flex-col gap-3 items-center">
          {c.cta && (
            <Link
              to={`/eleve/abonnement/${story.id}`}
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm bg-gradient-to-r from-terracotta to-gold text-navy shadow-soft hover:shadow-glow transition-shadow"
            >
              <Crown size={16} /> {c.cta}
            </Link>
          )}
          <Link to="/eleve/histoires" className="text-terracotta underline text-sm">
            Retour aux histoires
          </Link>
        </div>
      </div>
    </StudentLayout>
  );
}
