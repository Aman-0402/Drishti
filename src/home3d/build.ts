// The 3D models: what each one is and how to build it.
import * as THREE from "three";
import type { Kind } from "../site";
import { buildFrame } from "./frame";
import type { Look } from "./glasses";
import { buildShop } from "./shop";

export type { Look };

export type Model = {
  kind: Kind;
  group: THREE.Group;
  /** Size, centre and the angle the camera looks from. */
  radius: number;
  target: THREE.Vector3;
  azimuth: number;
  elevation: number;
  /** True while something moves by itself, so frames keep being drawn. */
  readonly animated: boolean;
  /** How bright the room is, 1 or less. */
  mood: number;
  /** `time` in seconds. At time 0 everything snaps to rest. */
  update: (time: number, look: Look) => void;
  /** A tap on the picture: returns true when it did something. */
  poke?: (ray: THREE.Raycaster, time: number) => boolean;
  /** Film only: draws the model at second `t` of the opening film. */
  film?: (t: number) => void;
  dispose: () => void;
};

export const START: Look = { shape: "square", color: "tortoise", size: "m", tint: "clear" };

export function buildModel(kind: Kind, look: Look = START): Model {
  return kind === "shop" ? buildShop() : buildFrame(look);
}
