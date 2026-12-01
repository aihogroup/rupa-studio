"use client";

import { useState } from "react";
import { Clock, PlayCircle } from "lucide-react";
import { courses, levels, type Level } from "./content";
import s from "./styles.module.css";

export function CourseList() {
  const [level, setLevel] = useState<Level | "semua">("semua");
  const list = level === "semua" ? courses : courses.filter((c) => c.level === level);

  return (
    <>
      <div className={s.filters} role="group" aria-label="Tingkat kemampuan">
        {levels.map((l) => (
          <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)} className={s.filter}>
            {l.label}
          </button>
        ))}
      </div>
      <p className={s.count} aria-live="polite">
        {list.length} kursus
      </p>
      <ul className={s.courses}>
        {list.map((c) => (
          <li key={c.id} className={s.course}>
            <div className={s.thumb} style={{ background: c.color }} aria-hidden>
              <span>{c.glyph}</span>
            </div>
            <div className={s.courseBody}>
              <span className={s.level}>{c.level}</span>
              <h3>{c.title}</h3>
              <p className={s.meta}>
                <span><PlayCircle size={14} aria-hidden /> {c.lessons} materi</span>
                <span><Clock size={14} aria-hidden /> {c.hours} jam</span>
              </p>
              <p className={s.mentorName}>oleh {c.mentor}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
