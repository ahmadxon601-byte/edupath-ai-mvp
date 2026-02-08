const KEY_COMPLETED = "completedLessons";
const KEY_QUIZ_RESULTS = "quizResult";
const KEY_QUIZ_RESULTS_LEGACY = "quizResults";
const KEY_UNLOCKED_MODULE = "unlockedModuleId";
const KEY_LAST_ACTIVE = "lastActiveDate";
const KEY_STREAK = "streakCount";

const DEFAULT_UNLOCKED_MODULE = 1;

function isBrowser() {
  return typeof window !== "undefined";
}

function emitStorageChange() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event("edupath-storage"));
}

function safeParse(value, fallback) {
  if (!value) return fallback;
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateString(value) {
  const [year, month, day] = (value || "").split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function daysBetween(a, b) {
  if (!a || !b) return null;
  const diff = b.getTime() - a.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

export function getCompletedLessons() {
  if (!isBrowser()) return [];
  return safeParse(localStorage.getItem(KEY_COMPLETED), []);
}

export function setCompletedLessons(lessonIds) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY_COMPLETED, JSON.stringify(lessonIds));
  emitStorageChange();
}

export function markLessonCompleted(lessonId) {
  if (!isBrowser()) return [];
  const completed = new Set(getCompletedLessons());
  completed.add(lessonId);
  const next = Array.from(completed);
  setCompletedLessons(next);
  return next;
}

export function getQuizResults() {
  if (!isBrowser()) return {};
  const primary = safeParse(localStorage.getItem(KEY_QUIZ_RESULTS), {});
  if (Object.keys(primary || {}).length > 0) return primary;
  const legacy = safeParse(localStorage.getItem(KEY_QUIZ_RESULTS_LEGACY), {});
  if (Object.keys(legacy || {}).length > 0) {
    localStorage.setItem(KEY_QUIZ_RESULTS, JSON.stringify(legacy));
    return legacy;
  }
  return {};
}

export function setQuizResult(quizId, result) {
  if (!isBrowser()) return {};
  const current = getQuizResults();
  const next = { ...current, [quizId]: result };
  localStorage.setItem(KEY_QUIZ_RESULTS, JSON.stringify(next));
  localStorage.setItem(KEY_QUIZ_RESULTS_LEGACY, JSON.stringify(next));
  emitStorageChange();
  return next;
}

export function setQuizResults(results) {
  if (!isBrowser()) return {};
  const next = results || {};
  localStorage.setItem(KEY_QUIZ_RESULTS, JSON.stringify(next));
  localStorage.setItem(KEY_QUIZ_RESULTS_LEGACY, JSON.stringify(next));
  emitStorageChange();
  return next;
}

export function getUnlockedModuleId() {
  if (!isBrowser()) return DEFAULT_UNLOCKED_MODULE;
  const raw = localStorage.getItem(KEY_UNLOCKED_MODULE);
  const parsed = Number(raw);
  if (!parsed || Number.isNaN(parsed)) return DEFAULT_UNLOCKED_MODULE;
  return parsed;
}

export function setUnlockedModuleId(moduleId) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY_UNLOCKED_MODULE, String(moduleId));
  emitStorageChange();
}

export function updateStreak() {
  if (!isBrowser()) return { streakCount: 0, lastActiveDate: null };
  const today = getTodayString();
  const lastActive = localStorage.getItem(KEY_LAST_ACTIVE);
  let streak = Number(localStorage.getItem(KEY_STREAK)) || 0;

  if (!lastActive) {
    streak = 1;
  } else if (lastActive !== today) {
    const diff = daysBetween(parseDateString(lastActive), parseDateString(today));
    streak = diff === 1 ? streak + 1 : 1;
  }

  localStorage.setItem(KEY_LAST_ACTIVE, today);
  localStorage.setItem(KEY_STREAK, String(streak));
  emitStorageChange();
  return { streakCount: streak, lastActiveDate: today };
}

export function getStreak() {
  if (!isBrowser()) return { streakCount: 0, lastActiveDate: null };
  const streakCount = Number(localStorage.getItem(KEY_STREAK)) || 0;
  const lastActiveDate = localStorage.getItem(KEY_LAST_ACTIVE);
  return { streakCount, lastActiveDate };
}

export const serverSnapshot = {
  completedLessons: [],
  quizResults: {},
  unlockedModuleId: DEFAULT_UNLOCKED_MODULE,
  streak: { streakCount: 0, lastActiveDate: null },
};

let cachedSnapshot = serverSnapshot;
let cachedKey = "";

export function getSnapshot() {
  if (!isBrowser()) return serverSnapshot;

  const completedRaw = localStorage.getItem(KEY_COMPLETED) || "[]";
  const quizRaw =
    localStorage.getItem(KEY_QUIZ_RESULTS) ||
    localStorage.getItem(KEY_QUIZ_RESULTS_LEGACY) ||
    "{}";
  const unlockedRaw = localStorage.getItem(KEY_UNLOCKED_MODULE) || "";
  const lastActiveRaw = localStorage.getItem(KEY_LAST_ACTIVE) || "";
  const streakRaw = localStorage.getItem(KEY_STREAK) || "";

  const nextKey = `${completedRaw}|${quizRaw}|${unlockedRaw}|${lastActiveRaw}|${streakRaw}`;
  if (nextKey === cachedKey) return cachedSnapshot;

  const unlockedParsed = Number(unlockedRaw);
  const unlockedModuleId =
    !unlockedParsed || Number.isNaN(unlockedParsed)
      ? DEFAULT_UNLOCKED_MODULE
      : unlockedParsed;

  cachedKey = nextKey;
  cachedSnapshot = {
    completedLessons: safeParse(completedRaw, []),
    quizResults: safeParse(quizRaw, {}),
    unlockedModuleId,
    streak: {
      streakCount: Number(streakRaw) || 0,
      lastActiveDate: lastActiveRaw || null,
    },
  };

  return cachedSnapshot;
}

export function readAppState() {
  return getSnapshot();
}

export function buildProgressPayload() {
  const completed = getCompletedLessons();
  const completedLessons = {};
  completed.forEach((lessonId) => {
    completedLessons[lessonId] = true;
  });

  return {
    unlockedModules: getUnlockedModuleId(),
    completedLessons,
    quizResult: getQuizResults(),
  };
}

export function applyProgressData(data) {
  if (!data) return;
  const unlocked = Number(data.unlockedModules);
  if (Number.isFinite(unlocked) && unlocked > 0) {
    setUnlockedModuleId(unlocked);
  }

  const completedMap = data.completedLessons || {};
  const completed = Object.keys(completedMap).filter(
    (lessonId) => completedMap[lessonId]
  );
  setCompletedLessons(completed);

  const quizResult = data.quizResult || {};
  setQuizResults(quizResult);
}

export function subscribeToStorage(callback) {
  if (!isBrowser()) return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener("edupath-storage", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("edupath-storage", handler);
  };
}
