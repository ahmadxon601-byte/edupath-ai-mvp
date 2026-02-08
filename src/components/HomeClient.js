"use client";

import { useEffect, useSyncExternalStore } from "react";
import ModuleCard from "./ModuleCard";
import {
  readAppState,
  serverSnapshot,
  subscribeToStorage,
  updateStreak,
} from "@/lib/storage";
import { canTakeQuiz } from "@/lib/progress";

export default function HomeClient({ curriculum }) {
  const appState = useSyncExternalStore(
    subscribeToStorage,
    readAppState,
    () => serverSnapshot
  );

  useEffect(() => {
    updateStreak();
  }, []);

  const { completedLessons, quizResults, unlockedModuleId } = appState;

  return (
    <div className="grid" style={{ gap: "32px" }}>
      <section className="card">
        <div className="grid two" style={{ alignItems: "center" }}>
          <div>
            <div className="tag">Desktop-first MVP</div>
            <h1 style={{ fontSize: "36px", marginTop: "16px" }}>
              EduPath AI IT Foundation
            </h1>
            <p className="muted" style={{ marginTop: "12px", maxWidth: "520px" }}>
              Darslarni tugating, testlarni oching va modulma-modul oldinga
              siljiting. Sizning progress ushbu brauzerda local saqlanadi.
            </p>
          </div>
          <div className="card" style={{ background: "var(--bg-strong)" }}>
            <div style={{ fontSize: "18px", fontWeight: 600 }}>Qisqa qoidalar</div>
            <ul style={{ marginTop: "12px", paddingLeft: "18px", lineHeight: 1.8 }}>
              <li>10 ta dars tugasa test ochiladi.</li>
              <li>70%+ ball olsa keyingi modul ochiladi.</li>
              <li>1-modul doim ochiq.</li>
            </ul>
          </div>
        </div>
      </section>

      {curriculum.modules.map((module) => {
        const isUnlocked = module.id <= unlockedModuleId;
        const quizState =
          quizResults[module.id] || quizResults[module.quiz?.id];
        const quizAvailable = canTakeQuiz(
          module.id,
          module.lessons,
          completedLessons,
          unlockedModuleId
        );
        return (
          <ModuleCard
            key={module.id}
            module={module}
            completedLessons={completedLessons}
            isUnlocked={isUnlocked}
            quizState={quizState}
            canTakeQuiz={quizAvailable}
          />
        );
      })}
    </div>
  );
}
