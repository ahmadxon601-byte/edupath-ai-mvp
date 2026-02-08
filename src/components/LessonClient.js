"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { canOpenLesson } from "@/lib/progress";
import {
  markLessonCompleted,
  readAppState,
  serverSnapshot,
  subscribeToStorage,
} from "@/lib/storage";

export default function LessonClient({ lesson, moduleTitle, nextLessonId }) {
  const router = useRouter();
  const appState = useSyncExternalStore(
    subscribeToStorage,
    readAppState,
    () => serverSnapshot
  );

  const { completedLessons, unlockedModuleId } = appState;
  const isUnlocked = canOpenLesson(
    lesson.id,
    lesson.moduleId,
    unlockedModuleId
  );
  const isCompleted = completedLessons.includes(lesson.id);

  const goNext = () => {
    if (nextLessonId) {
      router.push(`/lesson/${nextLessonId}`);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="grid" style={{ gap: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div className="muted" style={{ fontSize: "12px", letterSpacing: "1px" }}>
            {moduleTitle}
          </div>
          <h1 style={{ fontSize: "30px", marginTop: "6px" }}>{lesson.title}</h1>
        </div>
        <span
          className={`tag ${
            isCompleted ? "success" : isUnlocked ? "" : "warning"
          }`}
        >
          {isCompleted ? "Completed" : isUnlocked ? "Available" : "Locked"}
        </span>
      </div>

      <section className="card">
        {!isUnlocked ? (
          <p className="muted">
            This lesson is locked. Pass the previous module quiz to unlock.
          </p>
        ) : (
          <>
            <p style={{ fontSize: "17px", lineHeight: 1.7 }}>{lesson.content}</p>
            <div style={{ marginTop: "20px" }}>
              <div style={{ fontWeight: 600 }}>Key points</div>
              <ul style={{ marginTop: "8px", paddingLeft: "18px", lineHeight: 1.8 }}>
                {lesson.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </section>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Link href="/" className="button secondary">
          Back to Home
        </Link>
        {isCompleted ? (
          <button className="button" onClick={goNext} disabled={!isUnlocked}>
            Next lesson
          </button>
        ) : (
          <button
            className="button"
            disabled={!isUnlocked}
            onClick={() => {
              markLessonCompleted(lesson.id);
              goNext();
            }}
          >
            Mark as Completed
          </button>
        )}
      </div>
    </div>
  );
}
