// Dev only, not part of the build. Draws the models as pictures: run `npm run dev`, then in the browser console
// `(await import("/src/home3d/stills.ts")).shoot()` returns [file name, webp data URL] pairs for public/photos/.
import { COLLECTION, SHAPES, type ColorId, type Kind, type ShapeId } from "../site";
import { buildModel, START, type Look } from "./build";
import { fontReady } from "./kit";
import { makeStudio } from "./studio";

/** One colour for each shape's picture, so the gallery shows the range. */
const FINISH: Record<ShapeId, ColorId> = {
  pop: "lilac", oval: "mint", round: "gold", square: "tortoise", aviator: "black", cat: "navy", rect: "black", rimless: "gold",
  hexagon: "silver", browline: "tortoise", wayfarer: "black", butterfly: "tortoise", panto: "crystal", smart: "navy",
};

const SHAPES_TO_SHOOT: [file: string, kind: Kind, look: Look, w: number, h: number][] = [
  ["hero", "frame", START, 1000, 800],
  ...SHAPES.map((s) => [`shape-${s.id}`, "frame", { ...START, shape: s.id, color: FINISH[s.id] }, 900, 700] as [string, Kind, Look, number, number]),
  ...COLLECTION.filter((i) => i.group === "sun" && i.frame).map(
    (i) => [i.still, "frame", { ...START, shape: i.frame!.shape, color: i.frame!.color, tint: i.frame!.tint }, 900, 700] as [string, Kind, Look, number, number],
  ),
  ...COLLECTION.filter((i) => i.gear).map(
    (i) => [i.still, "gear", { ...START, gear: i.gear, hue: i.id === "contact" ? "hazel" : i.hues![0].id }, 900, 700] as [string, Kind, Look, number, number],
  ),
  ["shop", "shop", START, 1000, 800],
];

export async function shoot(only?: string[]) {
  await fontReady();
  const studio = makeStudio(true);
  studio.renderer.setPixelRatio(1);
  const out: [string, string][] = [];
  for (const [file, kind, look, w, h] of SHAPES_TO_SHOOT) {
    if (only && !only.includes(file)) continue;
    studio.renderer.setSize(w, h, false);
    studio.camera.aspect = w / h;
    studio.camera.updateProjectionMatrix();
    const model = buildModel(kind, look);
    studio.scene.add(model.group);
    model.update(0, look);
    studio.setMood(model.mood);
    studio.look(studio.fit(model.radius), model.target, model.azimuth, model.elevation);
    studio.renderer.shadowMap.needsUpdate = true;
    studio.renderer.render(studio.scene, studio.camera);
    out.push([file, studio.renderer.domElement.toDataURL("image/webp", 0.88)]);
    studio.scene.remove(model.group);
    model.dispose();
  }
  studio.dispose();
  return out;
}
