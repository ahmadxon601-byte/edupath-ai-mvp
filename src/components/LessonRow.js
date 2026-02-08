import Link from "next/link";

export default function LessonRow({ lesson, status, href }) {
  const content = (
    <div className={`lesson-row ${status === "locked" ? "locked" : ""}`}>
      <div>
        <div style={{ fontWeight: 600 }}>{lesson.title}</div>
        <div className="muted" style={{ fontSize: "13px", marginTop: "4px" }}>
          {lesson.id}
        </div>
      </div>
      <span
        className={`tag ${
          status === "completed"
            ? "success"
            : status === "available"
              ? ""
              : "warning"
        }`}
      >
        {status}
      </span>
    </div>
  );

  if (status === "locked") {
    return content;
  }

  return <Link href={href}>{content}</Link>;
}
