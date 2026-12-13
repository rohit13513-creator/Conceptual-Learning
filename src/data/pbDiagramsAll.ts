import type { Scene } from "../components/sceneKit";
import { PB_DIAGRAMS_1 } from "./pbDiagrams1";
import { PB_DIAGRAMS_2 } from "./pbDiagrams2";

export const PB_DIAGRAMS: Record<string, () => Scene> = { ...PB_DIAGRAMS_1, ...PB_DIAGRAMS_2 };
