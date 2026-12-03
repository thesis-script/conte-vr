import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Crown, Check, Lock, Hourglass, CloudUpload, XCircle, Sparkles, ChevronLeft } from "lucide-react";
import StudentLayout from "../../components/StudentLayout";
import Button from "../../components/Button";
import { useData } from "../../context/DataContext";
import { SUBSCRIPTION_PLANS } from "../../data/subscriptionPlans";
import { useSubscription } from "../../hooks/useSubscription";

const STATUS_LABELS = {
  pending: { label: "En attente de validation", icon: Hourglass, className: "bg-gold/25 text-terracotta" },
  approved: { label: "Acceptée — bientôt en ligne", icon: CloudUpload, className: "bg-bright/10 text-bright" },
  rejected: { label: "Refusée", icon: XCircle, className: "bg-terracotta/15 text-brown" },
};

const BENEFITS = [
  "Toutes les scènes du conte",
  "Vocabulaire illustré et traduit en arabe",
  "L'évaluation à la fin du conte",
];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function StatusBadge({ status }) {
  const s = STATUS_LABELS[status];
  if (!s) return null;
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full ${s.className}`}>
      <Icon size={12} /> {s.label}
    </span>
  );
}

// Liste "Mes abonnements" (sans conte sélectionné)
function MyRequests() {
  const { stories } = useData();
  const { requests } = useSubscription();

  return (
    <div className="max-w-3xl mx-auto px-5 py-10 md:py-14">
      <span className="text-xs uppercase tracking-wider text-bright font-mono">Abonnements</span>
      <h1 className="font-display text-3xl text-navy mt-1 mb-2">Mes demandes d'abonnement</h1>
      <p className="text-navy/60 mb-8">
        Pour t'abonner à un conte premium, choisis-le dans la liste des histoires.
      </p>
      <div className="flex flex-col gap-3">
        {requests.map((r) => {
          const story = stories.find((s) => s.id === r.storyId);
          return (
            <div key={r.id} className="rounded-2xl bg-royal/6 border border-bright/15 p-4 flex flex-wrap items-center gap-4">
              <span className="text-3xl">{story?.cover || "📘"}</span>
              <div className="flex-1 min-w-40">
                <p className="text-sm font-medium text-navy">{story?.title || "Conte supprimé"}</p>
                <p className="text-xs text-navy/50">
                  Formule {SUBSCRIPTION_PLANS[r.plan]?.label.toLowerCase()} — demandée le {formatDate(r.createdAt)}
                </p>
              </div>
              <StatusBadge status={r.status} />
              {r.status === "rejected" && story && (
                <Link to={`/eleve/abonnement/${story.id}`} className="text-xs text-terracotta underline">
                  Refaire une demande
                </Link>
              )}
            </div>
          );
        })}
        {requests.length === 0 && (
          <p className="text-center text-sm text-navy/45 py-10">
            Tu n'as encore fait aucune demande.{" "}
            <Link to="/eleve/histoires" className="text-terracotta underline">
              Voir les histoires
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default function Subscription() {
  const { storyId } = useParams();
  const { stories } = useData();
  const { requestFor, requestSubscription } = useSubscription();
  const [plan, setPlan] = useState("mensuel");

  if (!storyId) {
    return (
      <StudentLayout>
        <MyRequests />
      </StudentLayout>
    );
  }

  const story = stories.find((s) => s.id === storyId && s.status === "Publié");
  const request = requestFor(storyId);

  if (!story || !story.premium) {
    return (
      <StudentLayout>
        <div className="max-w-lg mx-auto px-5 py-20 text-center">
          <p className="text-navy/60 mb-4">
            {story ? "Ce conte est gratuit, aucun abonnement n'est nécessaire." : "Ce conte est introuvable."}
          </p>
          <Link to="/eleve/histoires" className="text-terracotta underline text-sm">
            Retour aux histoires
          </Link>
        </div>
      </StudentLayout>
    );
  }

  const canRequest = !request || request.status === "rejected";

  return (
    <StudentLayout>
      <div className="max-w-3xl mx-auto px-5 py-10 md:py-14">
        <Link to="/eleve/histoires" className="text-xs text-navy/55 hover:text-terracotta flex items-center gap-1 mb-6">
          <ChevronLeft size={14} /> Retour aux histoires
        </Link>

        {/* Conte sélectionné */}
        <div className="rounded-3xl bg-gradient-to-br from-royal/8 to-lavender/8 border border-gold/40 p-6 flex items-center gap-5 mb-8">
          <span className="text-6xl">{story.cover}</span>
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-gold/25 text-terracotta mb-1">
              <Crown size={11} /> Conte premium
            </span>
            <h1 className="font-display text-2xl text-navy">{story.title}</h1>
            <p className="text-sm text-navy/60 mt-1">{story.summary}</p>
          </div>
        </div>

        {request?.status === "pending" && (
          <div className="rounded-3xl bg-gold/12 border border-gold/50 p-7 text-center">
            <Hourglass size={32} className="mx-auto text-terracotta mb-3" />
            <h2 className="font-display text-xl text-navy mb-2">Demande envoyée à ton enseignant</h2>
            <p className="text-sm text-navy/65 max-w-md mx-auto">
              Ta demande d'abonnement ({SUBSCRIPTION_PLANS[request.plan]?.label.toLowerCase()}) est en attente de
              validation. Tu recevras une notification dès que ton enseignant l'aura acceptée ou refusée.
            </p>
          </div>
        )}

        {request?.status === "approved" && (
          <div className="rounded-3xl bg-bright/8 border border-bright/30 p-7 text-center">
            <CloudUpload size={32} className="mx-auto text-bright mb-3" />
            <h2 className="font-display text-xl text-navy mb-2">Abonnement accepté — bientôt en ligne</h2>
            <p className="text-sm text-navy/65 max-w-md mx-auto">
              Ton enseignant a accepté ta demande le {formatDate(request.decidedAt)}. Ce conte est en cours de mise en
              ligne et sera disponible très bientôt.
            </p>
          </div>
        )}

        {canRequest && (
          <>
            {request?.status === "rejected" && (
              <div className="rounded-2xl bg-terracotta/10 border border-terracotta/30 p-4 mb-6 flex items-center gap-3 text-sm text-brown">
                <XCircle size={18} className="shrink-0" />
                Ta précédente demande a été refusée par ton enseignant. Tu peux envoyer une nouvelle demande.
              </div>
            )}

            <h2 className="font-display text-xl text-navy mb-4">Choisis ta formule</h2>
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              {Object.values(SUBSCRIPTION_PLANS).map((p) => {
                const active = plan === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlan(p.id)}
                    className={`text-left rounded-3xl border p-6 transition-colors ${
                      active ? "bg-gold/12 border-gold ring-2 ring-gold/60" : "bg-royal/6 border-bright/15 hover:border-gold/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-lg text-navy">{p.label}</span>
                      {active && <Check size={18} className="text-terracotta" />}
                    </div>
                    <p className="font-display text-3xl text-terracotta">
                      {p.price} <span className="text-sm text-navy/50 font-body">{p.period}</span>
                    </p>
                  </button>
                );
              })}
            </div>

            <ul className="flex flex-col gap-2 mb-8">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-navy/70">
                  <Sparkles size={14} className="text-terracotta shrink-0" /> {b}
                </li>
              ))}
            </ul>

            <div className="text-center">
              <Button variant="primary" onClick={() => requestSubscription(story.id, plan)}>
                <Lock size={16} /> Confirmer l'abonnement — {SUBSCRIPTION_PLANS[plan].price}
              </Button>
              <p className="text-[11px] text-navy/45 mt-3">
                Ta demande sera envoyée à ton enseignant pour validation. Prototype : aucun paiement n'est demandé.
              </p>
            </div>
          </>
        )}
      </div>
    </StudentLayout>
  );
}
