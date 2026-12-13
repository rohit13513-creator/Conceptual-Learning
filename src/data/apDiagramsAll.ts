import type { Scene } from "../components/sceneKit";
import { AP_DIAGRAMS_1 } from "./apDiagrams1";
import { AP_DIAGRAMS_2 } from "./apDiagrams2";

export const AP_DIAGRAMS: Record<string, () => Scene> = { ...AP_DIAGRAMS_1, ...AP_DIAGRAMS_2 };
