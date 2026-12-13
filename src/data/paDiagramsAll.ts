import type { Scene } from "../components/sceneKit";
import { PA_DIAGRAMS_1 } from "./paDiagrams1";
import { PA_DIAGRAMS_2 } from "./paDiagrams2";

export const PA_DIAGRAMS: Record<string, () => Scene> = { ...PA_DIAGRAMS_1, ...PA_DIAGRAMS_2 };
