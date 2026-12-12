import type { SceneDef } from './engine';
import { SCENES_A } from './scenesA';
import { SCENES_B } from './scenesB';
import { SCENES_C } from './scenesC';
import { SCENES_D } from './scenesD';
import { SCENES_E } from './scenesE';

// Every 3D animation of the notes, by id. The notes ask for an animation with  { t: "anim", id: "..." }.
export const SCENES: Record<string, SceneDef> = { ...SCENES_A, ...SCENES_B, ...SCENES_C, ...SCENES_D, ...SCENES_E };
