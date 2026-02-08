import { promises as fs } from "fs";
import path from "path";

let cached = null;

export async function loadTrack() {
  if (cached && process.env.NODE_ENV !== "development") return cached;
  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "it-foundation-100.json"
  );
  const raw = await fs.readFile(filePath, "utf-8");
  cached = JSON.parse(raw);
  return cached;
}

export function getAllLessons(track) {
  if (!track?.modules) return [];
  return track.modules.flatMap((module) => module.lessons || []);
}

function mapLegacyIdToNew(id) {
  const match = /^m(\d+)-l(\d+)$/i.exec(id || "");
  if (!match) return null;
  const moduleIndex = Number(match[1]);
  const lessonIndex = Number(match[2]);
  if (!moduleIndex || !lessonIndex) return null;
  const number = (moduleIndex - 1) * 10 + lessonIndex;
  if (number <= 0) return null;
  return `L${String(number).padStart(3, "0")}`;
}

function mapNewIdToLegacy(id) {
  const match = /^L(\d{3})$/i.exec(id || "");
  if (!match) return null;
  const number = Number(match[1]);
  if (!number) return null;
  const moduleIndex = Math.ceil(number / 10);
  const lessonIndex = ((number - 1) % 10) + 1;
  return `m${moduleIndex}-l${lessonIndex}`;
}

export function getLessonById(track, id) {
  const lessons = getAllLessons(track);
  if (!id) return null;
  const normalized = String(id).trim();
  const normalizedLower = normalized.toLowerCase();
  let lesson = lessons.find(
    (item) => String(item.id).trim() === normalized
  );
  if (!lesson) {
    lesson = lessons.find(
      (item) => String(item.id).trim().toLowerCase() === normalizedLower
    );
  }
  if (lesson) return lesson;
  const mapped = mapLegacyIdToNew(normalized);
  if (mapped) {
    lesson = lessons.find(
      (item) => String(item.id).trim() === mapped
    );
    if (lesson) return lesson;
  }
  const legacy = mapNewIdToLegacy(normalized);
  if (!legacy) return null;
  return (
    lessons.find((item) => String(item.id).trim() === legacy) || null
  );
}

export async function getCurriculum() {
  return loadTrack();
}
