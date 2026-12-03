import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCircle2, XCircle } from "lucide-react";
import { useData } from "../context/DataContext";
import { useSubscription } from "../hooks/useSubscription";

// Notifications de l'élève : décisions de l'enseignant sur ses demandes d'abonnement.
export default function NotificationBell() {
  const { stories } = useData();
  const { notifications, unseenCount, markNotificationsSeen } = useSubscription();
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState([]);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  function toggle() {
    if (!open) {
      // garde en surbrillance les nouveautés pendant que le menu est ouvert
      setHighlighted(notifications.filter((n) => !n.seen).map((n) => n.id));
      markNotificationsSeen();
    }
    setOpen(!open);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={toggle}
        className="relative p-2 rounded-full text-navy/60 hover:text-terracotta hover:bg-royal/8 transition-colors"
        aria-label={`Notifications${unseenCount ? ` (${unseenCount} nouvelle${unseenCount > 1 ? "s" : ""})` : ""}`}
      >
        <Bell size={18} />
        {unseenCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-terracotta text-white text-[10px] font-semibold flex items-center justify-center">
            {unseenCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-bright/15 shadow-soft overflow-hidden z-50">
          <p className="px-4 py-3 text-sm font-semibold text-navy border-b border-bright/10">Notifications</p>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((n) => {
              const story = stories.find((s) => s.id === n.storyId);
              const approved = n.status === "approved";
              return (
                <Link
                  key={n.id}
                  to={story ? `/eleve/abonnement/${story.id}` : "/eleve/abonnement"}
                  onClick={() => setOpen(false)}
                  className={`flex gap-3 px-4 py-3 text-sm hover:bg-royal/6 border-b border-bright/5 ${
                    highlighted.includes(n.id) ? "bg-gold/10" : ""
                  }`}
                >
                  {approved ? (
                    <CheckCircle2 size={18} className="text-bright shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={18} className="text-terracotta shrink-0 mt-0.5" />
                  )}
                  <span className="text-navy/75">
                    Ton enseignant a <strong>{approved ? "accepté" : "refusé"}</strong> ta demande d'abonnement à{" "}
                    <strong>{story?.title || "un conte"}</strong>.
                    {approved && " Le conte sera bientôt en ligne."}
                    <span className="block text-[11px] text-navy/45 mt-0.5">
                      {new Date(n.decidedAt).toLocaleString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </span>
                </Link>
              );
            })}
            {notifications.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-navy/45">Aucune notification pour le moment.</p>
            )}
          </div>
          <Link
            to="/eleve/abonnement"
            onClick={() => setOpen(false)}
            className="block text-center text-xs text-terracotta py-2.5 hover:bg-royal/6"
          >
            Voir mes demandes d'abonnement
          </Link>
        </div>
      )}
    </div>
  );
}
