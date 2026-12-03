import { useApp } from "../context/AppContext";
import { useData } from "../context/DataContext";

// Abonnements de l'élève connecté, conte par conte.
//
// accessFor(story) renvoie :
//   "free"     → conte gratuit, accessible
//   "none"     → conte premium, aucune demande
//   "pending"  → demande envoyée, en attente de l'enseignant
//   "approved" → demande acceptée (le conte sera bientôt mis en ligne)
//   "rejected" → demande refusée (l'élève peut refaire une demande)
export function useSubscription() {
  const { user } = useApp();
  const { subscriptions, requestSubscription, markNotificationsSeen } = useData();

  const mine = user ? subscriptions.filter((r) => r.studentName === user.name) : [];
  const requestFor = (storyId) => mine.find((r) => r.storyId === storyId) || null;

  const accessFor = (story) => {
    if (!story) return "none";
    if (!story.premium) return "free";
    return requestFor(story.id)?.status || "none";
  };

  const notifications = mine
    .filter((r) => r.status !== "pending")
    .sort((a, b) => (b.decidedAt || "").localeCompare(a.decidedAt || ""));

  return {
    requests: mine,
    requestFor,
    accessFor,
    notifications,
    unseenCount: notifications.filter((r) => !r.seen).length,
    requestSubscription: (storyId, planId) => user && requestSubscription(user.name, storyId, planId),
    markNotificationsSeen: () => user && markNotificationsSeen(user.name),
  };
}
