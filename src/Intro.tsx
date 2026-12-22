import { useEffect, useRef, useState } from "react";
import { PLACE } from "./site";

const KEY = "drishti-intro";
/** Seconds in the film: the name comes into focus between these two moments, and the tagline follows. */
const FOCUS = [2.7, 4.3];
const TAGLINE = 4.6;

/** Once per visit, and not with reduced motion. `?intro` forces it. */
function wanted() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return new URLSearchParams(location.search).has("intro") || !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** Decided once, so the 3D behind knows whether the visitor is about to watch the film. */
export const showsIntro = wanted();

/** True when the visitor asked the browser to save data, so no film is fetched. */
const savingData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * A pair of glasses is put together on a pale table, and the name comes into focus. The film is a video drawn from the
 * site's own 3D model (src/home3d/film.ts). If it cannot play, a drawn pair of lenses brings the name into focus instead.
 */
export default function Intro() {
  const [open, setOpen] = useState(showsIntro);
  const [drawn, setDrawn] = useState(savingData);
  const [tagline, setTagline] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const name = useRef<HTMLParagraphElement>(null);
  const playing = useRef(false);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("intro");
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      document.documentElement.classList.remove("intro");
    };
  }, [open]);

  // The film: start it, follow it (the name sharpens with the film's clock), and give up on it if it does not start soon.
  useEffect(() => {
    if (!open || drawn || leaving) return;
    const film = video.current!;
    film.muted = true;
    film.play().catch(() => setDrawn(true));
    let frame = requestAnimationFrame(function follow() {
      const k = clamp((film.currentTime - FOCUS[0]) / (FOCUS[1] - FOCUS[0]));
      if (name.current) {
        name.current.style.filter = `blur(${(1 - k) ** 2 * 16}px)`;
        name.current.style.opacity = String(Math.min(1, k * 3));
      }
      setTagline(film.currentTime >= TAGLINE);
      frame = requestAnimationFrame(follow);
    });
    const slow = setTimeout(() => !playing.current && setDrawn(true), 2500);
    const stuck = setTimeout(() => setLeaving(true), 10000);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(slow);
      clearTimeout(stuck);
    };
  }, [open, drawn, leaving]);

  useEffect(() => {
    if (!open || !drawn) return;
    const timer = setTimeout(() => setLeaving(true), 2600);
    return () => clearTimeout(timer);
  }, [open, drawn]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(close, 500);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (!open) return null;
  return (
    <div className="intro-screen" data-leaving={leaving || undefined} role="status" aria-label={`Loading ${PLACE.name}`}>
      {drawn ? (
        <div className="intro-drawn">
          <svg viewBox="0 0 200 100" aria-hidden fill="none" stroke="#0d2236" strokeWidth="5" strokeLinecap="round">
            <circle cx="56" cy="56" r="32" className="i-ring" />
            <circle cx="144" cy="56" r="32" className="i-ring" style={{ animationDelay: "0.15s" }} />
            <path d="M88 48q12-9 24 0M24 40 8 22M176 40l16-18" />
          </svg>
          <p className="intro-name">{PLACE.name}</p>
        </div>
      ) : (
        <div className="intro-stage">
          <video
            ref={video}
            src={`${import.meta.env.BASE_URL}intro.mp4`}
            muted
            playsInline
            preload="auto"
            aria-hidden
            onPlaying={() => (playing.current = true)}
            onEnded={() => setLeaving(true)}
            onError={() => setDrawn(true)}
          />
          <div className="intro-words" aria-hidden>
            <p className="intro-name" ref={name}>{PLACE.name}</p>
            <p className="intro-tag" data-on={tagline || undefined}>{PLACE.tagline}</p>
          </div>
        </div>
      )}
      <button type="button" onClick={close}>Skip</button>
    </div>
  );
}
