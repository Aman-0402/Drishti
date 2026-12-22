// The pair of glasses on its own: any shape, finish and tint, folding when tapped, and the opening film.
import * as THREE from "three";
import type { Model } from "./build";
import { dress, makeMats, makePair, TINTS, type Look, type Pair } from "./glasses";
import { makeKit } from "./kit";

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from), 0, 1);
const easeOut = (k: number) => 1 - (1 - k) ** 3;
const easeInOut = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const back = (k: number) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;

export function buildFrame(start: Look): Model {
  const kit = makeKit();
  const mats = makeMats(kit);
  const group = new THREE.Group();
  const float = new THREE.Group();
  group.add(float);

  // The shadow the pair throws on the table it floats over.
  const floor = new THREE.Mesh(kit.geo(new THREE.PlaneGeometry(60, 60)), kit.own(new THREE.ShadowMaterial({ opacity: 0.12 })));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -3.6;
  floor.receiveShadow = true;
  group.add(floor);

  // A bright streak that crosses the lenses at the end of the film.
  const glintTex = kit.canvasTex(128, 16, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(0.5, "rgba(255,255,255,1)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const glint = new THREE.Mesh(
    kit.geo(new THREE.PlaneGeometry(1.6, 7)),
    kit.own(new THREE.MeshBasicMaterial({ map: glintTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })),
  );
  glint.rotation.z = 0.35;
  glint.position.z = 0.7;
  glint.renderOrder = 5;
  float.add(glint);

  let pair: Pair | null = null;
  let key = "";
  let color = start.color;
  let born = -10;
  let last = 0;
  let fold = 0;
  let foldTo = 0;
  let moving = false;
  let intro = 1; // 1 = film mode off
  const tint = { color: new THREE.Color(), sheen: new THREE.Color(), opacity: 0, sheenOpacity: 0 };
  const goal = { color: new THREE.Color(), sheen: new THREE.Color(), opacity: 0, sheenOpacity: 0 };
  let tintSet = false;

  function build(look: Look) {
    if (pair) {
      float.remove(pair.group);
      pair.dispose();
    }
    pair = makePair(look, mats);
    float.add(pair.group);
    key = `${look.shape}${look.size}`;
    color = look.color;
    pose();
  }

  function setGoal(look: Look) {
    const t = TINTS[look.tint];
    goal.color.set(t.color);
    goal.sheen.set(t.sheen);
    goal.opacity = t.opacity;
    goal.sheenOpacity = t.sheenOpacity;
  }
  function applyTint() {
    mats.lens.color.copy(tint.color);
    mats.lens.opacity = tint.opacity;
    mats.sheen.color.copy(tint.sheen);
    mats.sheen.opacity = tint.sheenOpacity;
  }

  function pose() {
    if (!pair) return;
    pair.templeR.rotation.y = 1.5 * fold;
    pair.templeL.rotation.y = -1.5 * fold;
    pair.templeR.position.z = pair.templeZ;
    pair.templeL.position.z = pair.templeZ - 0.36 * fold;
  }

  const model: Model = {
    kind: "frame",
    group,
    radius: 7.4,
    target: new THREE.Vector3(0, -0.2, -3.4),
    azimuth: 1.12,
    elevation: 0.14,
    get animated() {
      return moving;
    },
    mood: 1,
    update(time, look) {
      const snap = time === 0;
      const dt = snap ? 1 : clamp(time - last, 0, 0.1);
      last = time;
      if (key !== `${look.shape}${look.size}` || !pair) {
        build(look);
        born = snap ? -10 : time;
      } else if (color !== look.color) {
        dress(pair, look.color, mats);
        color = look.color;
      }
      setGoal(look);
      if (!tintSet || snap) {
        tint.color.copy(goal.color);
        tint.sheen.copy(goal.sheen);
        tint.opacity = goal.opacity;
        tint.sheenOpacity = goal.sheenOpacity;
        tintSet = true;
      } else {
        const k = 1 - 0.0008 ** dt;
        tint.color.lerp(goal.color, k);
        tint.sheen.lerp(goal.sheen, k);
        tint.opacity += (goal.opacity - tint.opacity) * k;
        tint.sheenOpacity += (goal.sheenOpacity - tint.sheenOpacity) * k;
      }
      if (intro === 1) applyTint();

      fold = snap ? foldTo : fold + (foldTo - fold) * (1 - 0.0004 ** dt);
      if (Math.abs(fold - foldTo) < 0.002) fold = foldTo;
      pose();

      // A new shape pops in.
      const age = time - born;
      const pop = age < 0.5 ? 1 - 0.12 * Math.exp(-age * 9) * (1 - age * 2) : 1;
      float.scale.setScalar(pop);
      moving = fold !== foldTo || age < 0.5 || tint.opacity !== goal.opacity && Math.abs(tint.opacity - goal.opacity) > 0.004;
      if (!moving) {
        tint.opacity = goal.opacity;
        tint.sheenOpacity = goal.sheenOpacity;
        tint.color.copy(goal.color);
        tint.sheen.copy(goal.sheen);
        applyTint();
      }
    },
    poke(ray) {
      if (!pair || ray.intersectObject(pair.group, true).length === 0) return false;
      foldTo = foldTo ? 0 : 1;
      moving = true;
      return true;
    },
    film(t) {
      intro = 0;
      if (!pair) build(start);
      const p = pair!;
      fold = foldTo = 0;
      pose();
      const slideL = easeOut(span(t, 0.3, 1.7));
      const slideR = easeOut(span(t, 0.5, 1.9));
      p.frontL.position.x = lerp(-17, -p.cx, slideL);
      p.frontR.position.x = lerp(17 + p.cx, p.cx, slideR);
      p.frontL.rotation.z = lerp(0.5, 0, slideL);
      p.frontR.rotation.z = lerp(-0.5, 0, slideR);
      const drop = back(span(t, 1.5, 2.3));
      p.bridge.position.y = lerp(7, 0, drop);
      p.bridge.visible = t > 1.5;
      const fa = easeInOut(span(t, 2.2, 3.1));
      const fb = easeInOut(span(t, 2.4, 3.3));
      p.templeR.rotation.y = 1.5 * (1 - fa);
      p.templeL.rotation.y = -1.5 * (1 - fb);
      p.templeL.position.z = p.templeZ - 0.36 * (1 - fb);
      p.templeR.visible = t > 2.1;
      p.templeL.visible = t > 2.3;

      // The lenses fill with colour, then a streak of light crosses them.
      const fill = easeOut(span(t, 2.7, 3.5));
      applyTint();
      mats.lens.opacity = tint.opacity * fill;
      mats.sheen.opacity = tint.sheenOpacity * fill;
      const g = span(t, 3.6, 4.5);
      glint.position.x = lerp(-9, 9, easeInOut(g));
      (glint.material as THREE.MeshBasicMaterial).opacity = Math.sin(g * Math.PI) * 0.85;

      float.rotation.y = lerp(-0.7, 0, easeOut(span(t, 0.2, 4.6)));
      float.position.y = Math.sin(t * 2.2) * 0.12 * (1 - span(t, 3.8, 4.6));
      float.scale.setScalar(1);
    },
    dispose() {
      pair?.dispose();
      kit.dispose();
    },
  };
  void easeInOut;
  return model;
}
