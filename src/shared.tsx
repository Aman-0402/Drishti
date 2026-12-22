import { COLORS, SHAPES, type ColorId, type ShapeId } from "./site";
import type { Look } from "./home3d/glasses";
import { START } from "./home3d/start";

/** The still pictures, drawn from the 3D models (see home3d/stills.ts). */
export const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.webp`;

export const shapeOf = (id: ShapeId) => SHAPES.find((s) => s.id === id)!;
export const colorOf = (id: ColorId) => COLORS.find((c) => c.id === id)!;

/** A pair is the one in the hero picture when it matches the start. */
export const isStart = (look: Look) => look.shape === START.shape && look.color === START.color && look.size === START.size && look.tint === START.tint;
