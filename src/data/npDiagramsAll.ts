import type { Scene } from "../components/sceneKit";
import { NP_DIAGRAMS_1 } from "./npDiagrams";
import { NP_DIAGRAMS_2 } from "./npDiagrams2";
import { NP_DIAGRAMS_3 } from "./npDiagrams3";

export const NP_DIAGRAMS: Record<string, () => Scene> = { ...NP_DIAGRAMS_1, ...NP_DIAGRAMS_2, ...NP_DIAGRAMS_3 };
