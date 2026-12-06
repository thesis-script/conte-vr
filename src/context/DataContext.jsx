import { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  seedStories,
  seedQuizzes,
  seedStudents,
  seedTeacherProfile,
  premiumStories,
  premiumQuizzes,
} from "../data/storyData";
import { SUBSCRIPTION_PLANS } from "../data/subscriptionPlans";
import { deleteStoredVideo, listStoredVideos, readStoredVideo, saveStoredVideo } from "../data/videoStorage";

const DataContext = createContext(null);

const KEYS = {
<<<<<<< HEAD
  stories: "contevr_stories",
  quizzes: "contevr_quizzes",
  students: "contevr_students",
  teacherProfile: "contevr_teacher_profile",
  subscriptions: "contevr_subscriptions",
  seedVersion: "contevr_seed_version",
=======
  stories: "méta fle_stories",
  quizzes: "méta fle_quizzes",
  students: "méta fle_students",
  teacherProfile: "méta fle_teacher_profile",
  subscriptions: "méta fle_subscriptions",
  seedVersion: "méta fle_seed_version",
>>>>>>> ca7a431 (Initial commit)
};

const SEED_VERSION = 2;

// Navigateurs qui ont déjà des données enregistrées : on ajoute une seule fois
// les contes premium (sans écraser ce que l'enseignant a modifié ou supprimé ensuite).
function migrateStoredData() {
  try {
    const version = Number(localStorage.getItem(KEYS.seedVersion) || 1);
    if (version >= SEED_VERSION) return;

    const rawStories = localStorage.getItem(KEYS.stories);
    if (rawStories) {
      const stories = JSON.parse(rawStories);
      const ids = new Set(stories.map((s) => s.id));
      const missing = premiumStories.filter((s) => !ids.has(s.id));
      localStorage.setItem(KEYS.stories, JSON.stringify([...stories, ...missing]));
    }

    const rawQuizzes = localStorage.getItem(KEYS.quizzes);
    if (rawQuizzes) {
      const quizzes = JSON.parse(rawQuizzes);
      localStorage.setItem(KEYS.quizzes, JSON.stringify({ ...premiumQuizzes, ...quizzes }));
    }

    localStorage.setItem(KEYS.seedVersion, String(SEED_VERSION));
  } catch {
    // stockage illisible : loadOrSeed repartira des données de démonstration
  }
}

function loadOrSeed(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through to seed
  }
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

// Broadcast channel-like sync across tabs/components via the "storage" event
// only fires in *other* tabs, so within the same tab we rely on React state
// shared through this single provider (mounted once at the app root) —
// this guarantees teacher edits and student views read from the same source.

export function DataProvider({ children }) {
  const [stories, setStories] = useState(() => {
    migrateStoredData();
    return loadOrSeed(KEYS.stories, seedStories);
  });
  const [quizzes, setQuizzes] = useState(() => loadOrSeed(KEYS.quizzes, seedQuizzes));
  const [students, setStudents] = useState(() => loadOrSeed(KEYS.students, seedStudents));
  const [teacherProfile, setTeacherProfile] = useState(() =>
    loadOrSeed(KEYS.teacherProfile, seedTeacherProfile)
  );
  // Demandes d'abonnement des élèves, conte par conte.
  const [subscriptions, setSubscriptions] = useState(() => {
    const stored = loadOrSeed(KEYS.subscriptions, []);
    return Array.isArray(stored) ? stored : []; // ancien format (objet) ignoré
  });
  const [videos, setVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);
  const [videosError, setVideosError] = useState("");

  useEffect(() => {
    let active = true;
    listStoredVideos()
      .then((storedVideos) => {
        if (active) setVideos(storedVideos);
      })
      .catch((error) => {
        console.error("Unable to load videos from browser storage.", error);
        if (active) setVideosError("Impossible de charger les vidéos enregistrées sur cet appareil.");
      })
      .finally(() => {
        if (active) setVideosLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(KEYS.stories, JSON.stringify(stories));
  }, [stories]);
  useEffect(() => {
    localStorage.setItem(KEYS.quizzes, JSON.stringify(quizzes));
  }, [quizzes]);
  useEffect(() => {
    localStorage.setItem(KEYS.students, JSON.stringify(students));
  }, [students]);
  useEffect(() => {
    localStorage.setItem(KEYS.teacherProfile, JSON.stringify(teacherProfile));
  }, [teacherProfile]);
  useEffect(() => {
    localStorage.setItem(KEYS.subscriptions, JSON.stringify(subscriptions));
  }, [subscriptions]);

  // ---- Demandes d'abonnement (une par élève et par conte) ----
  // status : "pending" (en attente) | "approved" (acceptée) | "rejected" (refusée)
  // seen   : l'élève a-t-il vu la notification de la décision ?
  const requestSubscription = useCallback((studentName, storyId, planId) => {
    if (!studentName || !storyId || !SUBSCRIPTION_PLANS[planId]) return;
    setSubscriptions((list) => {
      const active = list.find(
        (r) => r.studentName === studentName && r.storyId === storyId && r.status !== "rejected"
      );
      if (active) return list;
      return [
        {
          id: `abo-${Date.now()}`,
          studentName,
          storyId,
          plan: planId,
          status: "pending",
          createdAt: new Date().toISOString(),
          decidedAt: null,
          seen: true,
        },
        // une nouvelle demande remplace un ancien refus pour le même conte
        ...list.filter((r) => !(r.studentName === studentName && r.storyId === storyId)),
      ];
    });
  }, []);

  const decideSubscription = useCallback((requestId, approved) => {
    setSubscriptions((list) =>
      list.map((r) =>
        r.id === requestId && r.status === "pending"
          ? { ...r, status: approved ? "approved" : "rejected", decidedAt: new Date().toISOString(), seen: false }
          : r
      )
    );
  }, []);

  const markNotificationsSeen = useCallback((studentName) => {
    setSubscriptions((list) =>
      list.some((r) => r.studentName === studentName && !r.seen)
        ? list.map((r) => (r.studentName === studentName ? { ...r, seen: true } : r))
        : list
    );
  }, []);

  // ---- Stories CRUD ----
  const addStory = useCallback((story) => {
    setStories((list) => [
      ...list,
      {
        id: `histoire-${Date.now()}`,
        cover: "📘",
        level: "2ème année moyenne",
        duration: "—",
        status: "Brouillon",
        scenes: [],
        ...story,
      },
    ]);
  }, []);

  const updateStory = useCallback((id, patch) => {
    setStories((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const deleteStory = useCallback((id) => {
    setStories((list) => list.filter((s) => s.id !== id));
    setQuizzes((q) => {
      const next = { ...q };
      delete next[id];
      return next;
    });
  }, []);

  // ---- Quizzes CRUD (scoped to a story id) ----
  const addQuestion = useCallback((storyId, question) => {
    setQuizzes((q) => ({
      ...q,
      [storyId]: [...(q[storyId] || []), { id: `q${Date.now()}`, type: "mcq", ...question }],
    }));
  }, []);

  const updateQuestion = useCallback((storyId, questionId, patch) => {
    setQuizzes((q) => ({
      ...q,
      [storyId]: (q[storyId] || []).map((item) =>
        item.id === questionId ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const deleteQuestion = useCallback((storyId, questionId) => {
    setQuizzes((q) => ({
      ...q,
      [storyId]: (q[storyId] || []).filter((item) => item.id !== questionId),
    }));
  }, []);

  // ---- Students CRUD ----
  const addStudent = useCallback((student) => {
    setStudents((list) => [
      ...list,
      { id: Date.now(), completion: 0, lastScore: 0, storiesDone: 0, ...student },
    ]);
  }, []);

  const updateStudent = useCallback((id, patch) => {
    setStudents((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const deleteStudent = useCallback((id) => {
    setStudents((list) => list.filter((s) => s.id !== id));
  }, []);

  // ---- Teacher profile ----
  const updateTeacherProfile = useCallback((patch) => {
    setTeacherProfile((p) => ({ ...p, ...patch }));
  }, []);

  const addVideo = useCallback(async (file, details) => {
    const video = await saveStoredVideo(file, details);
    setVideos((list) => [video, ...list]);
    return video;
  }, []);

  const deleteVideo = useCallback(async (id) => {
    await deleteStoredVideo(id);
    setVideos((list) => list.filter((video) => video.id !== id));
  }, []);

  const getVideoFile = useCallback((id) => readStoredVideo(id), []);

  return (
    <DataContext.Provider
      value={{
        stories,
        addStory,
        updateStory,
        deleteStory,
        quizzes,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        teacherProfile,
        updateTeacherProfile,
        subscriptions,
        requestSubscription,
        decideSubscription,
        markNotificationsSeen,
        videos,
        videosLoading,
        videosError,
        addVideo,
        deleteVideo,
        getVideoFile,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
}
