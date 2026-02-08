import QuizClient from "./QuizClient";
import { requireSession } from "@/lib/auth-server";

export default async function QuizPage({ params }) {
  const { moduleId } = await params;
  await requireSession(`/quiz/${moduleId || ""}`);
  return <QuizClient moduleId={moduleId} />;
}
