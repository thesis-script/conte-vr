import { useState } from "react";
import { Check, X, Hourglass, CheckCircle2, XCircle, Inbox } from "lucide-react";
import TeacherLayout from "../../components/TeacherLayout";
import { useData } from "../../context/DataContext";
import { SUBSCRIPTION_PLANS } from "../../data/subscriptionPlans";

const TABS = [
  { id: "pending", label: "En attente" },
  { id: "decided", label: "Historique" },
];

function formatDateTime(iso) {
  return new Date(iso).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default function SubscriptionRequests() {
  const { subscriptions, stories, decideSubscription } = useData();
  const [tab, setTab] = useState("pending");

  const pending = subscriptions.filter((r) => r.status === "pending");
  const decided = subscriptions
    .filter((r) => r.status !== "pending")
    .sort((a, b) => (b.decidedAt || "").localeCompare(a.decidedAt || ""));
  const list = tab === "pending" ? pending : decided;

  return (
    <TeacherLayout>
      <div className="mb-8">
        <span className="text-xs uppercase tracking-wider text-bright font-mono">Gestion</span>
        <h1 className="font-display text-3xl text-navy mt-1">Demandes d'abonnement</h1>
        <p className="text-navy/60 mt-2">
          Les élèves demandent l'accès à un conte premium. Accepte ou refuse chaque demande : l'élève est notifié de ta
          décision.
        </p>
      </div>

      <div className="inline-flex gap-1 p-1 rounded-full bg-white border border-bright/15 mb-6">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === t.id ? "bg-gradient-to-r from-terracotta to-gold text-navy" : "text-navy/60 hover:text-navy"
            }`}
          >
            {t.label}
            {t.id === "pending" && pending.length > 0 && (
              <span className="ml-2 text-[11px] font-mono px-1.5 py-0.5 rounded-full bg-white/70">{pending.length}</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {list.map((r) => {
          const story = stories.find((s) => s.id === r.storyId);
          const plan = SUBSCRIPTION_PLANS[r.plan];
          return (
            <div
              key={r.id}
              className="rounded-2xl bg-royal/6 border border-bright/15 p-4 md:p-5 flex flex-wrap items-center gap-4"
            >
              <span className="text-3xl">{story?.cover || "📘"}</span>
              <div className="flex-1 min-w-48">
                <p className="text-sm text-navy">
                  <span className="font-semibold text-terracotta">{r.studentName}</span> souhaite s'abonner à{" "}
                  <span className="font-medium">{story?.title || "un conte supprimé"}</span>
                </p>
                <p className="text-xs text-navy/50 mt-0.5">
                  Formule {plan?.label.toLowerCase()} ({plan?.price} {plan?.period}) — demandée le{" "}
                  {formatDateTime(r.createdAt)}
                </p>
              </div>

              {r.status === "pending" ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => decideSubscription(r.id, false)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-terracotta/50 text-terracotta hover:bg-terracotta/10 transition-colors"
                  >
                    <X size={14} /> Refuser
                  </button>
                  <button
                    type="button"
                    onClick={() => decideSubscription(r.id, true)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-gradient-to-r from-terracotta to-gold text-navy shadow-soft hover:shadow-glow transition-shadow"
                  >
                    <Check size={14} /> Accepter
                  </button>
                </div>
              ) : (
                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full ${
                      r.status === "approved" ? "bg-bright/10 text-bright" : "bg-terracotta/15 text-brown"
                    }`}
                  >
                    {r.status === "approved" ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    {r.status === "approved" ? "Acceptée" : "Refusée"}
                  </span>
                  <p className="text-[11px] text-navy/45 mt-1">{formatDateTime(r.decidedAt)}</p>
                </div>
              )}
            </div>
          );
        })}

        {list.length === 0 && (
          <div className="text-center text-sm text-navy/45 py-14 flex flex-col items-center gap-2">
            {tab === "pending" ? <Hourglass size={28} /> : <Inbox size={28} />}
            {tab === "pending" ? "Aucune demande en attente." : "Aucune décision pour le moment."}
          </div>
        )}
      </div>
    </TeacherLayout>
  );
}
