import Link from "next/link";
import LessonRow from "./LessonRow";
import ProgressBar from "./ProgressBar";

export default function ModuleCard({
  module,
  completedLessons,
  isUnlocked,
  quizState,
  canTakeQuiz,
}) {
  const completedInModule = module.lessons.filter((lesson) =>
    completedLessons.includes(lesson.id)
  ).length;
  const totalLessons = module.lessons.length;
  const moduleStatus = isUnlocked ? "available" : "locked";
  const quizLabel = quizState?.passed
    ? "Test: o‘tdi"
    : quizState
      ? "Test: o‘tolmadi"
      : "Test: topshirilmagan";

  return (
    <section className={`card ${isUnlocked ? "" : "locked"}`}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
        <div>
          <div className="muted" style={{ fontSize: "12px", letterSpacing: "1px" }}>
            Module {module.id}
          </div>
          <h2 style={{ marginTop: "8px", fontSize: "22px" }}>{module.title}</h2>
          <p className="muted" style={{ marginTop: "8px", maxWidth: "520px" }}>
            {module.summary}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <span className={`tag ${isUnlocked ? "success" : "warning"}`}>
            {moduleStatus}
          </span>
          <div className="muted" style={{ fontSize: "12px", marginTop: "8px" }}>
            {quizLabel}
          </div>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <ProgressBar
          value={completedInModule}
          max={totalLessons}
          label="Lessons completed"
        />
      </div>

      <div className="grid" style={{ marginTop: "20px" }}>
        {module.lessons.map((lesson) => {
          const status = completedLessons.includes(lesson.id)
            ? "completed"
            : isUnlocked
              ? "available"
              : "locked";
          return (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              status={status}
              href={`/lesson/${lesson.id}`}
            />
          );
        })}
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className="muted" style={{ fontSize: "13px" }}>
          {canTakeQuiz
            ? "Test ochildi. 70%+ o‘tsangiz keyingi modul ochiladi."
            : "10/10 dars tugagandan keyin test ochiladi."}
        </div>
        {canTakeQuiz ? (
          <Link href={`/quiz/${module.id}`}>
            <button className="button">Testni boshlash</button>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
