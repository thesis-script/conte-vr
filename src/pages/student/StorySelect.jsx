import { Link } from "react-router-dom";
import { Clock, BookText, ArrowRight, Lock, Crown, Hourglass, CloudUpload, XCircle } from "lucide-react";
import StudentLayout from "../../components/StudentLayout";
import { useData } from "../../context/DataContext";
import { useSubscription } from "../../hooks/useSubscription";

export default function StorySelect() {
  const { stories } = useData();
  const { accessFor } = useSubscription();
  const visible = stories.filter((s) => s.status === "Publié");
  const lockedCount = visible.filter((s) => ["none", "rejected"].includes(accessFor(s))).length;

  return (
    <StudentLayout>
      <div className="max-w-5xl mx-auto px-5 py-10 md:py-14">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-wider text-bright font-mono">Tes histoires</span>
          <h1 className="font-display text-3xl text-navy mt-1">Choisis un conte à explorer</h1>
          <p className="text-navy/60 mt-2">Sélectionne une histoire pour commencer ton expérience immersive.</p>
        </div>

        {lockedCount > 0 && (
          <div className="rounded-2xl bg-gradient-to-r from-gold/20 to-terracotta/10 border border-gold/40 p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-terracotta flex items-center justify-center shrink-0">
                <Crown size={18} className="text-navy" />
              </span>
              <p className="text-sm text-navy/75">
                <strong>{lockedCount} conte{lockedCount > 1 ? "s" : ""} premium</strong>{" "}
                {lockedCount > 1 ? "sont réservés" : "est réservé"} aux abonnés. Choisis un conte pour t'y abonner :
                ton enseignant validera ta demande.
              </p>
            </div>
            <Link to="/eleve/abonnement" className="text-sm font-semibold text-terracotta underline hover:no-underline">
              Mes demandes
            </Link>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((story) => {
            const hasScenes = story.scenes.length > 0;
            const access = accessFor(story);
            const locked = access !== "free";
            const wordsCount = story.scenes.reduce((n, s) => n + s.words.length, 0);
            return (
              <div
                key={story.id}
                className={`group relative rounded-3xl bg-gradient-to-br from-royal/8 to-lavender/8 border p-6 md:p-7 flex flex-col transition-colors ${
                  locked
                    ? "border-gold/40"
                    : hasScenes
                    ? "border-bright/15 hover:border-gold/50"
                    : "border-bright/10 opacity-70"
                }`}
              >
                {story.premium && (
                  <span className="absolute top-5 right-5 inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-gold/25 text-terracotta">
                    {access === "approved" ? <Crown size={12} /> : <Lock size={12} />} Premium
                  </span>
                )}
                <div className={`text-6xl mb-4 ${locked && access !== "approved" ? "grayscale opacity-60" : ""}`}>{story.cover}</div>
                <span className="text-xs uppercase tracking-wider text-bright font-mono mb-1">
                  {story.level}
                </span>
                <h2 className="font-display text-xl text-navy mb-2">{story.title}</h2>
                <p className="text-sm text-navy/60 leading-relaxed mb-5 flex-1">{story.summary}</p>
                <div className="flex items-center gap-4 text-xs text-navy/55 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} /> {story.duration}
                  </span>
                  {hasScenes && (
                    <span className="flex items-center gap-1.5">
                      <BookText size={14} /> {wordsCount} mots
                    </span>
                  )}
                </div>
                {access === "pending" ? (
                  <Link
                    to={`/eleve/abonnement/${story.id}`}
                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm bg-gold/15 border border-gold/50 text-terracotta"
                  >
                    <Hourglass size={14} /> En attente de validation
                  </Link>
                ) : access === "approved" ? (
                  <Link
                    to={`/eleve/histoire/${story.id}`}
                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm bg-bright/10 border border-bright/30 text-bright"
                  >
                    <CloudUpload size={14} /> Abonné — bientôt en ligne
                  </Link>
                ) : locked ? (
                  <div className="flex flex-col gap-2">
                    {access === "rejected" && (
                      <p className="text-xs text-brown flex items-center justify-center gap-1">
                        <XCircle size={12} /> Ta demande a été refusée
                      </p>
                    )}
                    <Link
                      to={`/eleve/abonnement/${story.id}`}
                      className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm border border-gold text-terracotta bg-white/60 hover:bg-gold/15 transition-colors"
                    >
                      <Lock size={14} /> {access === "rejected" ? "Refaire une demande" : "S'abonner à ce conte"}
                    </Link>
                  </div>
                ) : hasScenes ? (
                  <Link
                    to={`/eleve/histoire/${story.id}`}
                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm bg-gradient-to-r from-terracotta to-gold text-navy shadow-soft group-hover:shadow-glow transition-shadow"
                  >
                    Commencer l'expérience <ArrowRight size={16} />
                  </Link>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-6 py-3 text-sm border border-dashed border-bright/30 text-navy/45">
                    <Lock size={14} /> Bientôt disponible
                  </span>
                )}
              </div>
            );
          })}

          {visible.length === 0 && (
            <p className="text-sm text-navy/45 col-span-2 text-center py-10">
              Aucune histoire publiée pour le moment.
            </p>
          )}
        </div>

      </div>
    </StudentLayout>
  );
}
