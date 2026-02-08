import Link from "next/link";
import LessonClient from "@/components/LessonClient";
import { getAllLessons, getLessonById, loadTrack } from "@/lib/data";
import { requireSession } from "@/lib/auth-server";

export default async function LessonPage({ params }) {
  const track = await loadTrack();
  const { id: lessonId } = await params;
  await requireSession(`/lesson/${lessonId}`);
  const lesson = getLessonById(track, lessonId);

  if (!lesson) {
    return (
      <div className="card">
        <h1>Dars topilmadi</h1>
        <p className="muted" style={{ marginTop: "8px" }}>
          Bunday dars ID mavjud emas.
        </p>
        <Link href="/" className="button secondary" style={{ marginTop: "16px" }}>
          Bosh sahifaga qaytish
        </Link>
      </div>
    );
  }

  const moduleTitle =
    track.modules.find((module) => module.id === lesson.moduleId)?.title || "";

  const allLessons = getAllLessons(track);
  const currentIndex = allLessons.findIndex(
    (item) => String(item.id).trim() === String(lesson.id).trim()
  );
  const nextLessonId =
    currentIndex >= 0 && currentIndex < allLessons.length - 1
      ? allLessons[currentIndex + 1].id
      : null;

  return (
    <LessonClient
      lesson={lesson}
      moduleTitle={moduleTitle}
      nextLessonId={nextLessonId}
    />
  );
}
