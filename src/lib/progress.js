import {
  getCompletedLessons,
  getQuizResults,
  getUnlockedModuleId,
} from "./storage";

export function getProgress(curriculum, stateOverride = null) {
  const modules = curriculum?.modules || [];
  const completedLessons =
    stateOverride?.completedLessons ?? getCompletedLessons();
  const quizResults = stateOverride?.quizResults ?? getQuizResults();
  const unlockedModuleId =
    stateOverride?.unlockedModuleId ?? getUnlockedModuleId();

  const totalLessons = modules.reduce(
    (sum, module) => sum + (module.lessons?.length || 0),
    0
  );
  const completedCount = completedLessons.length;
  const totalQuizzes = modules.length;
  const passedQuizzesCount = modules.filter(
    (module) =>
      quizResults[module.id]?.passed || quizResults[module.quiz?.id]?.passed
  ).length;

  return {
    totalLessons,
    completedCount,
    totalQuizzes,
    passedQuizzesCount,
    unlockedModuleId,
  };
}

export function canOpenLesson(lessonId, moduleId, unlockedModuleId) {
  const unlocked = unlockedModuleId ?? getUnlockedModuleId();
  if (!lessonId) return false;
  return moduleId <= unlocked;
}

export function canTakeQuiz(moduleId, moduleLessons, completedLessons, unlockedModuleId) {
  const unlocked = unlockedModuleId ?? getUnlockedModuleId();
  const completed = completedLessons ?? getCompletedLessons();
  if (moduleId > unlocked) return false;
  return moduleLessons.every((lesson) => completed.includes(lesson.id));
}

export function gradeQuiz(quiz, answers) {
  const questions = quiz?.questions || [];
  let correctCount = 0;
  questions.forEach((question, index) => {
    if (answers[index] === question.answerIndex) {
      correctCount += 1;
    }
  });
  const total = questions.length;
  const scorePercent = total === 0 ? 0 : Math.round((correctCount / total) * 100);
  const passed = scorePercent >= 70;

  return { scorePercent, correctCount, total, passed };
}
