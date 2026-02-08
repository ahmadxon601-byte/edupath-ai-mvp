"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import ProgressBar from "./ProgressBar";
import { getProgress } from "@/lib/progress";
import {
  readAppState,
  serverSnapshot,
  subscribeToStorage,
  updateStreak,
} from "@/lib/storage";

export default function DashboardClient({ curriculum }) {
  const appState = useSyncExternalStore(
    subscribeToStorage,
    readAppState,
    () => serverSnapshot
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    updateStreak();
  }, [curriculum]);

  const renderState = hydrated ? appState : serverSnapshot;

  const progress = getProgress(curriculum, renderState);
  const streak = renderState.streak;
  const quizResults = renderState.quizResults || {};

  return (
    <div className="grid" style={{ gap: "24px" }}>
      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ fontSize: "30px" }}>Dashboard</h1>
            <p className="muted" style={{ marginTop: "6px" }}>
              Mahalliy progress holati.
            </p>
          </div>
          <span className="tag success">Streak {streak.streakCount} kun</span>
        </div>
      </section>

      <section className="card">
        <div className="grid two" style={{ gap: "24px" }}>
          <ProgressBar
            value={progress.completedCount}
            max={progress.totalLessons}
            label="Tugatilgan darslar"
          />
          <ProgressBar
            value={progress.passedQuizzesCount}
            max={progress.totalQuizzes}
            label="Testdan o&apos;tganlar"
          />
        </div>
      </section>

      <section className="card">
        <div style={{ fontWeight: 600 }}>Hozirgi ochiq modul</div>
        <div style={{ fontSize: "20px", marginTop: "8px" }}>
          Module {progress.unlockedModuleId}
        </div>
        <div className="muted" style={{ marginTop: "6px" }}>
          Keyingi modulni ochish uchun testdan o&apos;ting.
        </div>
      </section>

      <section className="card">
        <div style={{ fontWeight: 600 }}>Test holati</div>
        <div className="grid" style={{ marginTop: "12px" }}>
          {curriculum.modules.map((module) => {
            const result =
              quizResults[module.id] || quizResults[module.quiz?.id];
            const label = result
              ? result.passed
                ? "Test: o'tdi"
                : "Test: o'tolmadi"
              : "Test: topshirilmagan";
            return (
              <div className="lesson-row" key={module.id}>
                <div>
                  <div style={{ fontWeight: 600 }}>{module.title}</div>
                  <div
                    className="muted"
                    style={{ fontSize: "13px", marginTop: "4px" }}
                  >
                    Modul {module.id}
                  </div>
                </div>
                <span className="tag">{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {curriculum.modules.map((module) => {
        const result =
          quizResults[module.id] || quizResults[module.quiz?.id];
        if (!result?.answers || !module.quiz?.questions) return null;

        const wrongQuestions = module.quiz.questions.filter((question) => {
          const userIndex =
            result.answers?.[question.id] ??
            result.answers?.[String(question.id)] ??
            -1;
          return userIndex !== question.answerIndex;
        });

        if (wrongQuestions.length === 0) return null;

        return (
          <section className="card" key={`wrong-${module.id}`}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 600 }}>
                Xato savollar (Modul {module.id})
              </div>
              <Link href={`/quiz/${module.id}`} className="button secondary">
                Qayta topshirish
              </Link>
            </div>

            <div className="grid" style={{ marginTop: "16px", gap: "16px" }}>
              {wrongQuestions.map((question) => {
                const userIndex =
                  result.answers?.[question.id] ??
                  result.answers?.[String(question.id)] ??
                  -1;
                const correctIndex = question.answerIndex;
                return (
                  <div className="question" key={question.id}>
                    <div style={{ fontWeight: 600 }}>
                      {question.question || question.prompt}
                    </div>
                    <div className="options">
                      {question.options.map((option, optionIndex) => {
                        const isCorrect = optionIndex === correctIndex;
                        const isUser =
                          optionIndex === userIndex && userIndex !== correctIndex;
                        return (
                          <div
                            className="option"
                            key={`${question.id}-${optionIndex}`}
                            style={{
                              borderColor: isCorrect
                                ? "rgba(15,107,102,0.5)"
                                : isUser
                                  ? "rgba(168,60,45,0.4)"
                                  : undefined,
                              color: isCorrect
                                ? "var(--accent-strong)"
                                : isUser
                                  ? "var(--danger)"
                                  : undefined,
                              textDecoration: isUser ? "line-through" : "none",
                            }}
                          >
                            <span>{option}</span>
                            {isCorrect && (
                              <span style={{ marginLeft: "auto", fontWeight: 600 }}>
                                To&apos;g&apos;ri javob
                              </span>
                            )}
                            {isUser && (
                              <span style={{ marginLeft: "auto", fontWeight: 600 }}>
                                Sizning javobingiz
                              </span>
                            )}
                          </div>
                        );
                      })}
                      {userIndex === -1 && (
                        <div className="muted" style={{ fontSize: "13px" }}>
                          Javob tanlanmagan
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
