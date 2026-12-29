"use client";
import { useState } from "react";

const WORDS = [
  { word: "Support", line: "Someone beside her, in school, at work and at home." },
  { word: "Heal", line: "Care for her body and her mind, without shame." },
  { word: "Empower", line: "Skills, confidence and a voice that carries." },
];

// The three words: choose one and the photo and sentence change with it.
export default function Words({ images }: { images: (string | null)[] }) {
  const [on, setOn] = useState(0);
  return (
    <figure className="words3">
      <div className="frame">{images.map((src, i) => src && <img key={WORDS[i].word} src={src} alt={i === on ? `S.H.E: ${WORDS[i].word}` : ""} className={i === on ? "on" : ""} />)}</div>
      <div className="choose" role="group" aria-label="Support, Heal, Empower">
        {WORDS.map((w, i) => <button key={w.word} aria-pressed={i === on} onClick={() => setOn(i)}>{w.word}</button>)}
      </div>
      <figcaption aria-live="polite">{WORDS[on].line}</figcaption>
    </figure>
  );
}
