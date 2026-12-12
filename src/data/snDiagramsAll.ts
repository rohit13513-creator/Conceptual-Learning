import type { Scene } from "../components/sceneKit";
import { SN_DIAGRAMS_1 } from "./snDiagrams";
import { SN_DIAGRAMS_2 } from "./snDiagrams2";
import { SN_DIAGRAMS_3 } from "./snDiagrams3";

export const SN_DIAGRAMS: Record<string, () => Scene> = { ...SN_DIAGRAMS_1, ...SN_DIAGRAMS_2, ...SN_DIAGRAMS_3 };
