"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import QuizForm from "./QuizForm";
import { canTakeQuiz, gradeQuiz } from "@/lib/progress";
import {
  getUnlockedModuleId,
  readAppState,
  serverSnapshot,
  setQuizResult,
  setUnlockedModuleId,
  subscribeToStorage,
} from "@/lib/storage";

export default function QuizClient({ module, totalModules }) {
  const appState = useSyncExternalStore(
    subscribeToStorage,
    readAppState,
    () => serverSnapshot
  );
  const [answers, setAnswers] = useState(
    () => new Array(module.quiz.questions.length).fill(null)
  );

  const { completedLessons, unlockedModuleId, quizResults } = appState;
  const result = quizResults[module.quiz.id] || null;

  const quizAvailable = useMemo(
    () => canTakeQuiz(module.id, module.lessons, completedLessons, unlockedModuleId),
    [module.id, module.lessons, completedLessons, unlockedModuleId]
  );

  const onChange = (questionIndex, optionIndex) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = optionIndex;
      return next;
    });
  };

  const onSubmit = () => {
    const graded = gradeQuiz(module.quiz, answers);
    const payload = {
      scorePercent: graded.scorePercent,
      passed: graded.passed,
      lastAttemptAt: new Date().toISOString(),
    };
    setQuizResult(module.quiz.id, payload);

    if (graded.passed) {
      const nextUnlock = Math.min(totalModules, module.id + 1);
      const currentUnlocked = getUnlockedModuleId();
      if (nextUnlock > currentUnlocked) {
        setUnlockedModuleId(nextUnlock);
      }
    }
  };

  return (
    <div className="grid" style={{ gap: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div className="muted" style={{ fontSize: "12px", letterSpacing: "1px" }}>
            Module {module.id}
          </div>
          <h1 style={{ fontSize: "30px", marginTop: "6px" }}>{module.title} Quiz</h1>
        </div>
        {result ? (
          <span className={`tag ${result.passed ? "success" : "danger"}`}>
            {result.passed ? "Passed" : "Failed"}
          </span>
        ) : (
          <span className="tag">Not taken</span>
        )}
      </div>

      <section className="card">
        {!quizAvailable ? (
          <p className="muted">
            Complete all 10 lessons in this module to unlock the quiz.
          </p>
        ) : (
          <QuizForm
            quiz={module.quiz}
            answers={answers}
            onChange={onChange}
            onSubmit={onSubmit}
            disabled={false}
          />
        )}
      </section>

      {result && (
        <section className="card">
          <div style={{ fontSize: "18px", fontWeight: 600 }}>Latest result</div>
          <div style={{ marginTop: "12px" }}>
            Score: {result.scorePercent}% - {result.passed ? "Pass" : "Fail"}
          </div>
          <div className="muted" style={{ marginTop: "6px", fontSize: "13px" }}>
            Attempted at: {new Date(result.lastAttemptAt).toLocaleString()}
          </div>
        </section>
      )}

      <div style={{ display: "flex", gap: "12px" }}>
        <Link href="/" className="button secondary">
          Back to Home
        </Link>
        <Link href="/dashboard" className="button secondary">
          View Dashboard
        </Link>
      </div>
    </div>
  );
}
