import type { Scene } from "../components/sceneKit";
import { DM_DIAGRAMS_1 } from "./dmDiagrams";
import { DM_DIAGRAMS_2 } from "./dmDiagrams2";
import { DM_DIAGRAMS_3 } from "./dmDiagrams3";

export const DM_DIAGRAMS: Record<string, () => Scene> = { ...DM_DIAGRAMS_1, ...DM_DIAGRAMS_2, ...DM_DIAGRAMS_3 };
