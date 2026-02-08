"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  getCompletedLessons,
  getQuizResults,
  getUnlockedModuleId,
  setQuizResult,
  setUnlockedModuleId,
} from "@/lib/storage";
import { canTakeQuiz } from "@/lib/progress";

export default function QuizClient({ moduleId }) {
  const numericModuleId = Number(moduleId);
  const [track, setTrack] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch("/data/it-foundation-100.json", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("JSON yuklanmadi");
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setTrack(data);
      })
      .catch(() => {
        if (!mounted) return;
        setTrack({ modules: [] });
      });
    return () => {
      mounted = false;
    };
  }, []);

  const moduleData = useMemo(() => {
    if (!track?.modules) return null;
    return track.modules.find(
      (item) => Number(item.moduleId ?? item.id) === numericModuleId
    );
  }, [track, numericModuleId]);

  const storedResult = useMemo(() => {
    if (!moduleData?.quiz?.questions) return null;
    const stored = getQuizResults();
    return (
      stored?.[String(numericModuleId)] ||
      stored?.[moduleData.quiz?.id] ||
      null
    );
  }, [moduleData, numericModuleId]);

  if (!track) {
    return (
      <div className="card">
        <h1>Test yuklanmoqda...</h1>
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div className="card">
        <h1>Test topilmadi</h1>
        <p className="muted" style={{ marginTop: "8px" }}>
          Bunday modul mavjud emas.
        </p>
      </div>
    );
  }

  const completedLessons = getCompletedLessons();
  const quizAvailable = canTakeQuiz(
    Number(moduleData.moduleId ?? moduleData.id),
    moduleData.lessons || [],
    completedLessons,
    getUnlockedModuleId()
  );
  const activeResult = result || storedResult;

  const onChange = (questionId, optionIndex) => {
    setAnswers((prev) => {
      return { ...prev, [questionId]: optionIndex };
    });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const questions = moduleData.quiz?.questions || [];
    const total = questions.length;
    let correct = 0;
    const answerMap = {};
    questions.forEach((question) => {
      const selectedIndex =
        answers?.[question.id] ?? answers?.[String(question.id)] ?? -1;
      answerMap[question.id] = Number.isInteger(selectedIndex)
        ? selectedIndex
        : -1;
      if (selectedIndex === question.answerIndex) {
        correct += 1;
      }
    });
    const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);
    const passed = scorePercent >= (moduleData.quiz?.passScorePercent || 70);
    const payload = {
      scorePercent,
      passed,
      takenAt: new Date().toISOString(),
      answers: answerMap,
    };
    setQuizResult(String(numericModuleId), payload);
    setResult(payload);

    if (passed) {
      const currentUnlocked = getUnlockedModuleId();
      const nextUnlocked = Math.max(currentUnlocked, numericModuleId + 1);
      setUnlockedModuleId(nextUnlocked);
    }
  };

  return (
    <div className="grid" style={{ gap: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div className="muted" style={{ fontSize: "12px", letterSpacing: "1px" }}>
            Modul {numericModuleId}
          </div>
          <h1 style={{ fontSize: "30px", marginTop: "6px" }}>
            {moduleData.quiz?.title || "Test"}
          </h1>
        </div>
        {activeResult ? (
          <span className={`tag ${activeResult.passed ? "success" : "danger"}`}>
            {activeResult.passed ? "O'tdingiz" : "O'tolmadingiz"}
          </span>
        ) : (
          <span className="tag">Test: topshirilmagan</span>
        )}
      </div>

      <section className="card">
        {!quizAvailable ? (
          <p className="muted">
            Test faqat 10 ta dars tugagandan keyin ochiladi.
          </p>
        ) : (
          <form className="quiz-form" onSubmit={onSubmit}>
            {moduleData.quiz?.questions?.map((question, index) => (
              <div className="question" key={question.id}>
                <div style={{ fontWeight: 600 }}>
                  {index + 1}. {question.question || question.prompt}
                </div>
                <div className="options">
                  {question.options.map((option, optionIndex) => (
                    <label
                      className="option"
                      key={`${question.id}-${optionIndex}`}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={optionIndex}
                        checked={answers?.[question.id] === optionIndex}
                        onChange={() => onChange(question.id, optionIndex)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <button className="button" type="submit">
              Testni yakunlash
            </button>
          </form>
        )}
      </section>

      {activeResult && (
        <section className="card">
          <div style={{ fontSize: "18px", fontWeight: 600 }}>Natija</div>
          <div style={{ marginTop: "12px" }}>
            Ball: {activeResult.scorePercent}% -{" "}
            {activeResult.passed ? "O'tdingiz" : "O'tolmadingiz"}
          </div>
          <div className="muted" style={{ marginTop: "6px", fontSize: "13px" }}>
            Sana: {new Date(activeResult.takenAt).toLocaleString()}
          </div>
        </section>
      )}

      <div style={{ display: "flex", gap: "12px" }}>
        <Link href="/" className="button secondary">
          Bosh sahifa
        </Link>
        <Link href="/dashboard" className="button secondary">
          Dashboard
        </Link>
      </div>
    </div>
  );
}
