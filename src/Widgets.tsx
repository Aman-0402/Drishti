import { useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";
import { blurFor } from "./logic.js";
import { FACES, SHAPES, type FaceId, type ShapeId } from "./site";
import { href } from "./nav";

/** A drawn outline of each face shape. */
const FACE_PATH: Record<FaceId, string> = {
  round: "M32 6c15 0 24 11 24 27s-9 27-24 27S8 49 8 33 17 6 32 6Z",
  square: "M12 8h40q4 0 4 5v26q0 9-8 14l-8 6H24l-8-6q-8-5-8-14V13q0-5 4-5Z",
  oval: "M32 3c13 0 20 14 20 31 0 17-9 28-20 28S12 51 12 34C12 17 19 3 32 3Z",
  heart: "M8 14q0-8 10-8h28q10 0 10 8c0 14-6 22-14 31l-10 14-10-14C14 36 8 28 8 14Z",
};

export function FaceIcon({ face }: { face: FaceId }) {
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
      <path d={FACE_PATH[face]} />
      <path d="M18 30q4-3 8 0M38 30q4-3 8 0" strokeLinecap="round" />
    </svg>
  );
}

/** Pick a face shape, see which frames suit it. Links go to the builder with that frame chosen. */
export function FaceFinder({ face, onFace, onShape, compact = false }: { face: FaceId | ""; onFace: (f: FaceId) => void; onShape?: (s: ShapeId) => void; compact?: boolean }) {
  const chosen = FACES.find((f) => f.id === face);
  const suits = SHAPES.filter((s) => face && s.suits.includes(face as FaceId));
  return (
    <div className="faces" data-compact={compact || undefined}>
      <div className="chips faceset" role="group" aria-label="Your face shape">
        {FACES.map((f) => (
          <button key={f.id} type="button" aria-pressed={face === f.id} onClick={() => onFace(f.id)}>
            <FaceIcon face={f.id} />
            <span>{f.name}</span>
          </button>
        ))}
      </div>
      <div className="facesays" aria-live="polite">
        {chosen ? (
          <>
            <p>{chosen.note}</p>
            <p className="suits">
              <b>Suits {chosen.name.toLowerCase()} faces:</b>
              {suits.map((s) =>
                onShape ? (
                  <button key={s.id} type="button" className="tag" onClick={() => onShape(s.id)}>{s.name}</button>
                ) : (
                  <a key={s.id} className="tag" href={`${href("frames/")}?s=${s.id}&f=${chosen.id}`}>{s.name}</a>
                ),
              )}
            </p>
          </>
        ) : (
          <p className="fine">Choose the shape nearest to your face. It is a guide, not a rule.</p>
        )}
      </div>
    </div>
  );
}

const CHART = ["E", "F P", "T O Z", "L P E D"];

/**
 * A sample of what a short-sighted eye sees without glasses and with them. Move the slider for the strength.
 * The blur is a picture of the effect, not a measurement.
 */
export function FocusDemo({ initial = -2 }: { initial?: number }) {
  const [power, setPower] = useState(initial);
  const [on, setOn] = useState(false);
  const blur = on ? 0 : blurFor(power);
  return (
    <div className="focus">
      <div className="focus-view" aria-hidden={false}>
        <div className="focus-chart" style={{ filter: `blur(${blur}px)` }}>
          {CHART.map((row, i) => <p key={row} style={{ fontSize: `${3.2 * 0.66 ** i}rem` }}>{row}</p>)}
        </div>
        <p className="focus-tag" aria-live="polite">{on ? "With the right lenses" : power === 0 ? "Without glasses: no blur at 0" : `Without glasses at ${power.toFixed(2).replace("-", "−")}`}</p>
      </div>
      <div className="focus-controls">
        <label className="field">Short sight: {power.toFixed(2).replace("-", "−")}
          <input type="range" min={-6} max={0} step={0.25} value={power} onChange={(e) => setPower(Number(e.target.value))} aria-label="Short sight, in dioptres" />
        </label>
        <button type="button" className="btn" aria-pressed={on} onClick={() => setOn(!on)}>
          {on ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
          {on ? "Take them off" : "Put them on"}
        </button>
        <p className="fine">A picture of the effect, not a measurement. Only an eye test tells you your real power.</p>
      </div>
    </div>
  );
}

export function Tick({ children }: { children: React.ReactNode }) {
  return <li><Check size={18} aria-hidden /><span>{children}</span></li>;
}
