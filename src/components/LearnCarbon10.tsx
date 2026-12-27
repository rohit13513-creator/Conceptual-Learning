import React, { useState } from "react";
import { mt } from "./MathText";
import { FlaskConical, ChevronLeft, ChevronRight, Lightbulb, HelpCircle, ListChecks, ShieldCheck, Beaker, MessageCircleQuestion, Atom, Brain, Droplets, Flame, Trophy, Zap, Leaf, Sun, Recycle, Network, Sigma, Sprout, Dna, Flower2, Bug, Users } from "lucide-react";
import { DownloadNotesLink } from "./DownloadNotesLink";
import { SceneFigure } from "./SceneFigure";
import { parseMarkup, fm } from "./sceneKit";
import { DIAGRAMS } from "../data/carbonDiagrams";
import { CARBON_A } from "../data/carbonNotesA";
import { CARBON_B } from "../data/carbonNotesB";
import { CARBON_C } from "../data/carbonNotesC";
import { CARBON_D } from "../data/carbonNotesD";
import { ACID_A } from "../data/acidNotesA";
import { ACID_B } from "../data/acidNotesB";
import { ACID_C } from "../data/acidNotesC";
import { ACID_D } from "../data/acidNotesD";
import { MNM_A } from "../data/mnmNotesA";
import { MNM_B } from "../data/mnmNotesB";
import { MNM_C } from "../data/mnmNotesC";
import { MNM_D } from "../data/mnmNotesD";
import { ELEC_A } from "../data/elecNotesA";
import { ELEC_B } from "../data/elecNotesB";
import { ELEC_C } from "../data/elecNotesC";
import { ELEC_D } from "../data/elecNotesD";
import { ENV_A } from "../data/envNotesA";
import { ENV_B } from "../data/envNotesB";
import { MAG_A } from "../data/magNotesA";
import { MAG_B } from "../data/magNotesB";
import { MAG_C } from "../data/magNotesC";
import { HARM_A } from "../data/harmNotesA";
import { HARM_B } from "../data/harmNotesB";
import { HARM_C } from "../data/harmNotesC";
import { SOL_A } from "../data/solNotesA";
import { SOL_B } from "../data/solNotesB";
import { SOL_C } from "../data/solNotesC";
import { EM_A } from "../data/emNotesA";
import { EM_B } from "../data/emNotesB";
import { EM_C } from "../data/emNotesC";
import { Anim3D } from "./anim/Anim3D";
import { MathAnim } from "./anim/MathAnim";
import { PW_A } from "../data/pwNotesA";
import { PW_B } from "../data/pwNotesB";
import { PW_C } from "../data/pwNotesC";
import { KT_A } from "../data/ktNotesA";
import { INV_A } from "../data/invNotesA";
import { INV_B } from "../data/invNotesB";
import { PN_A } from "../data/pnNotesA";
import { PN_B } from "../data/pnNotesB";
import { EC_A } from "../data/ecNotesA";
import { EC_B } from "../data/ecNotesB";
import { HL_A } from "../data/hlNotesA";
import { HL_B } from "../data/hlNotesB";
import { IV_A } from "../data/ivNotesA";
import { IV_B } from "../data/ivNotesB";
import { LT_A } from "../data/ltNotesA";
import { LT_B } from "../data/ltNotesB";
import { insertBeforeRevision, DF_FORCES, DF_ELECTRICITY, DF_PRESSURE, DF_SOLUTIONS, DF_HARMONY } from "../data/s8DiffFacts";
import { KT_B } from "../data/ktNotesB";
import { KT_C } from "../data/ktNotesC";
import { EH_A } from "../data/ehNotesA";
import { EH_B } from "../data/ehNotesB";
import { EH_C } from "../data/ehNotesC";
import { FO_A } from "../data/foNotesA";
import { FO_B } from "../data/foNotesB";
import { FO_C } from "../data/foNotesC";
import { FD_A } from "../data/fdNotesA";
import { FD_B } from "../data/fdNotesB";
import { FD_C } from "../data/fdNotesC";
import { BP_A } from "../data/bpNotesA";
import { BP_B } from "../data/bpNotesB";
import { BP_C } from "../data/bpNotesC";
import { AREA_A } from "../data/areaNotesA";
import { AREA_B } from "../data/areaNotesB";
import { AREA_C } from "../data/areaNotesC";
import { AREA_D } from "../data/areaNotesD";
import { AREA_E } from "../data/areaNotesE";
import { GT_A } from "../data/gtNotesA";
import { GT_B } from "../data/gtNotesB";
import { GT_C } from "../data/gtNotesC";
import { GT_D } from "../data/gtNotesD";
import { GT_E } from "../data/gtNotesE";
import { TD_A } from "../data/tdNotesA";
import { TD_B } from "../data/tdNotesB";
import { TD_C } from "../data/tdNotesC";
import { TD_D } from "../data/tdNotesD";
import { TD_E } from "../data/tdNotesE";
import { RN_A } from "../data/rnNotesA";
import { RN_B } from "../data/rnNotesB";
import { RN_C } from "../data/rnNotesC";
import { RN_D } from "../data/rnNotesD";
import { ATOM_A } from "../data/atomNotesA";
import { ATOM_B } from "../data/atomNotesB";
import { ATOM_C } from "../data/atomNotesC";
import { ATOM_D } from "../data/atomNotesD";
import { BOND_A } from "../data/bondNotesA";
import { BOND_B } from "../data/bondNotesB";
import { BOND_C } from "../data/bondNotesC";
import { BOND_D } from "../data/bondNotesD";
import { REPRO_A } from "../data/reproNotesA";
import { REPRO_B } from "../data/reproNotesB";
import { REPRO_C } from "../data/reproNotesC";
import { REPRO_D } from "../data/reproNotesD";
import { MIX_A } from "../data/mixNotesA";
import { MIX_B } from "../data/mixNotesB";
import { EARTH_A } from "../data/earthNotesA";
import { EARTH_B } from "../data/earthNotesB";
import { DIVER_A } from "../data/diverNotesA";
import { DIVER_B } from "../data/diverNotesB";
import { TISSUE_A } from "../data/tissueNotesA";
import { TISSUE_B } from "../data/tissueNotesB";
import { CELL_A } from "../data/cellNotesA";
import { CELL_B } from "../data/cellNotesB";
import { FOUNDATIONS_A } from "../data/foundationsNotesA";
import { FOUNDATIONS_B } from "../data/foundationsNotesB";
import { SOUND_A } from "../data/soundNotesA";
import { SOUND_B } from "../data/soundNotesB";
import { ENERGY_A } from "../data/energyNotesA";
import { ENERGY_B } from "../data/energyNotesB";
import { FORCES_A } from "../data/forcesNotesA";
import { FORCES_B } from "../data/forcesNotesB";
import { MOTION_A } from "../data/motionNotesA";
import { MOTION_B } from "../data/motionNotesB";
import { QC_A } from "../data/qcNotesA";
import { QC_B } from "../data/qcNotesB";
import { QC_C } from "../data/qcNotesC";
import { QC_D } from "../data/qcNotesD";
import { PP_A } from "../data/ppNotesA";
import { PP_B } from "../data/ppNotesB";
import { PP_C } from "../data/ppNotesC";
import { PP_D } from "../data/ppNotesD";
import { SN_A } from "../data/snNotesA";
import { SN_B } from "../data/snNotesB";
import { SN_C } from "../data/snNotesC";
import { SN_D } from "../data/snNotesD";
import { NP_TOPICS } from "../data/npNotesAll";
import { PB_TOPICS } from "../data/pbNotesAll";
import { AP_TOPICS } from "../data/apNotesAll";
import { WN_TOPICS } from "../data/wnNotesAll";
import { AI_TOPICS } from "../data/aiNotesAll";
import { LP_TOPICS } from "../data/lpNotesAll";
import { MS_TOPICS } from "../data/msNotesAll";
import { OR_TOPICS } from "../data/orNotesAll";
import { SG_TOPICS } from "../data/sgNotesAll";
import { SV_TOPICS } from "../data/svNotesAll";
import { PM_TOPICS } from "../data/pmNotesAll";
import { SQ_TOPICS } from "../data/sqNotesAll";
import { QD_TOPICS } from "../data/qdNotesAll";
import { PA_TOPICS } from "../data/paNotesAll";
import { DM_TOPICS } from "../data/dmNotesAll";
import { PY_A } from "../data/pyNotesA";
import { PY_B } from "../data/pyNotesB";
import { PY_C } from "../data/pyNotesC";
import { PY_D } from "../data/pyNotesD";
import { TRI_A } from "../data/triNotesA";
import { TRI_C } from "../data/triNotesC";
import { TRI_D } from "../data/triNotesD";
import { CIR_A } from "../data/cirNotesA";
import { CIR_B } from "../data/cirNotesB";
import { CIR_C } from "../data/cirNotesC";
import type { CBlock, CTopic } from "../data/carbonNotesTypes";

// Class X Chemistry notes: "Carbon and its Compounds" and "Acids, Bases and Salts". Simple words, point by point, with clear diagrams.
// Both chapters use the same screen; the chapter prop chooses the topics, the title, the mind map and the PDF (if there is one).

const CHAPTERS = {
  diver9: { topics: [...DIVER_A, ...DIVER_B], title: "Patterns in Life: Diversity and Classification", mapId: "diver_mindmap", pdfUrl: "/download/downloads/Class-9-Biology-Diversity-Notes.pdf" as string | undefined, pdfName: "Class-9-Biology-Diversity-Notes.pdf" },
  tissue9: { topics: [...TISSUE_A, ...TISSUE_B], title: "Tissues in Action", mapId: "tissue_mindmap", pdfUrl: "/download/downloads/Class-9-Biology-Tissues-Notes.pdf" as string | undefined, pdfName: "Class-9-Biology-Tissues-Notes.pdf" },
  cell9: { topics: [...CELL_A, ...CELL_B], title: "Cell: The Building Block of Life", mapId: "cell_mindmap", pdfUrl: "/download/downloads/Class-9-Biology-Cell-Notes.pdf" as string | undefined, pdfName: "Class-9-Biology-Cell-Notes.pdf" },
  foundations9: { topics: [...FOUNDATIONS_A, ...FOUNDATIONS_B], title: "Exploration: Entering the World of Secondary Science", mapId: "foundations_mindmap", pdfUrl: "/download/downloads/Class-9-Science-Exploration-Notes.pdf" as string | undefined, pdfName: "Class-9-Science-Exploration-Notes.pdf" },
  sound9: { topics: [...SOUND_A, ...SOUND_B], title: "Sound Waves: Characteristics and Applications", mapId: "sound_mindmap", pdfUrl: "/download/downloads/Class-9-Physics-Sound-Notes.pdf" as string | undefined, pdfName: "Class-9-Physics-Sound-Notes.pdf" },
  energy9: { topics: [...ENERGY_A, ...ENERGY_B], title: "Work, Energy and Simple Machines", mapId: "energy_mindmap", pdfUrl: "/download/downloads/Class-9-Physics-Work-Energy-Simple-Machines-Notes.pdf" as string | undefined, pdfName: "Class-9-Physics-Work-Energy-Simple-Machines-Notes.pdf" },
  forces9: { topics: [...FORCES_A, ...FORCES_B], title: "How Forces Affect Motion", mapId: "forces_mindmap", pdfUrl: "/download/downloads/Class-9-Physics-How-Forces-Affect-Motion-Notes.pdf" as string | undefined, pdfName: "Class-9-Physics-How-Forces-Affect-Motion-Notes.pdf" },
  motion9: { topics: [...MOTION_A, ...MOTION_B], title: "Describing Motion Around Us", mapId: "motion_mindmap", pdfUrl: "/download/downloads/Class-9-Physics-Describing-Motion-Notes.pdf" as string | undefined, pdfName: "Class-9-Physics-Describing-Motion-Notes.pdf" },
  earth9: { topics: [...EARTH_A, ...EARTH_B], title: "Earth as a System: Energy, Matter and Life", mapId: "earth_mindmap", pdfUrl: "/download/downloads/Class-9-Science-Earth-as-a-System-Notes.pdf" as string | undefined, pdfName: "Class-9-Science-Earth-as-a-System-Notes.pdf" },
  mix9: { topics: [...MIX_A, ...MIX_B], title: "Exploring Mixtures and their Separation", mapId: "mx_mindmap", pdfUrl: "/download/downloads/Class-9-Chemistry-Exploring-Mixtures-Notes.pdf" as string | undefined, pdfName: "Class-9-Chemistry-Exploring-Mixtures-Notes.pdf" },
  earth8: { topics: [...EH_A, ...EH_B, ...EH_C], title: "Our Home: Earth, a Unique Life Sustaining Planet", mapId: "eh_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Our-Home-Earth-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Our-Home-Earth-Notes.pdf" },
  keeptime8: { topics: [...KT_A, ...KT_B, ...KT_C], title: "Keeping Time with the Skies", mapId: "kt_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Keeping-Time-with-the-Skies-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Keeping-Time-with-the-Skies-Notes.pdf" },
  iv8: { topics: [...IV_A, ...IV_B], title: "The Invisible Living World: Beyond Our Naked Eye", mapId: "iv_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Invisible-Living-World-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Invisible-Living-World-Notes.pdf" },
  li8: { topics: [...LT_A, ...LT_B], title: "Light: Mirrors and Lenses", mapId: "li_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Light-Mirrors-and-Lenses-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Light-Mirrors-and-Lenses-Notes.pdf" },
  hl8: { topics: [...HL_A, ...HL_B], title: "Health: The Ultimate Treasure", mapId: "hl_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Health-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Health-Notes.pdf" },
  ec8: { topics: [...EC_A, ...EC_B], title: "Nature of Matter: Elements, Compounds and Mixtures", mapId: "ec_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Elements-Compounds-Mixtures-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Elements-Compounds-Mixtures-Notes.pdf" },
  pn8: { topics: [...PN_A, ...PN_B], title: "Particulate Nature of Matter", mapId: "pn_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Particulate-Nature-of-Matter-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Particulate-Nature-of-Matter-Notes.pdf" },
  inv8: { topics: [...INV_A, ...INV_B], title: "Exploring the Investigative World of Science", mapId: "inv_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Investigative-World-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Investigative-World-Notes.pdf" },
  pressure8: { topics: insertBeforeRevision([...PW_A, ...PW_B, ...PW_C], DF_PRESSURE), title: "Pressure, Winds, Storms, and Cyclones", mapId: "pw_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Pressure-Winds-Storms-Cyclones-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Pressure-Winds-Storms-Cyclones-Notes.pdf" },
  distribute8: { topics: DM_TOPICS, title: "We Distribute, Yet Things Multiply", mapId: "dm_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-We-Distribute-Yet-Things-Multiply-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-We-Distribute-Yet-Things-Multiply-Notes.pdf" },
  propa8: { topics: PA_TOPICS, title: "Proportional Reasoning-1", mapId: "pa_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Proportional-Reasoning-1-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Proportional-Reasoning-1-Notes.pdf" },
  algplay8: { topics: AP_TOPICS, title: "Algebra Play", mapId: "ap_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Algebra-Play-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Algebra-Play-Notes.pdf" },
  sqc8: { topics: SQ_TOPICS, title: "A Square and a Cube", mapId: "sq_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Square-and-Cube-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Square-and-Cube-Notes.pdf" },
  quad8: { topics: QD_TOPICS, title: "Quadrilaterals", mapId: "qd_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Quadrilaterals-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Quadrilaterals-Notes.pdf" },
  propb8: { topics: PB_TOPICS, title: "Proportional Reasoning-2", mapId: "pb_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Proportional-Reasoning-2-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Proportional-Reasoning-2-Notes.pdf" },
  numplay8: { topics: NP_TOPICS, title: "Number Play", mapId: "np_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Number-Play-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Number-Play-Notes.pdf" },
  story8: { topics: [...SN_A, ...SN_B, ...SN_C, ...SN_D], title: "A Story of Numbers", mapId: "sn_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-A-Story-of-Numbers-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-A-Story-of-Numbers-Notes.pdf" },
  powerplay8: { topics: [...PP_A, ...PP_B, ...PP_C, ...PP_D], title: "Power Play", mapId: "pp_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Power-Play-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Power-Play-Notes.pdf" },
  numbers9: { topics: WN_TOPICS, title: "The World of Numbers", mapId: "wn_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Numbers-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Numbers-Notes.pdf" },
  algebra9: { topics: AI_TOPICS, title: "Exploring Algebraic Identities", mapId: "ai_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Algebraic-Identities-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Algebraic-Identities-Notes.pdf" },
  linpoly9: { topics: LP_TOPICS, title: "Introduction to Linear Polynomials", mapId: "lp_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Linear-Polynomials-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Linear-Polynomials-Notes.pdf" },
  measure9: { topics: MS_TOPICS, title: "Measuring Space: Perimeter and Area", mapId: "ms_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Measuring-Space-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Measuring-Space-Notes.pdf" },
  orient9: { topics: OR_TOPICS, title: "Orienting Yourself: The Use of Coordinates", mapId: "or_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Coordinates-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Coordinates-Notes.pdf" },
  seq9: { topics: SG_TOPICS, title: "Predicting What Comes Next: Sequences and Progressions", mapId: "sg_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Sequences-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Sequences-Notes.pdf" },
  sv9: { topics: SV_TOPICS, title: "Math of Space: Surface Area and Volume", mapId: "sv_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Surface-Area-Volume-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Surface-Area-Volume-Notes.pdf" },
  pm9: { topics: PM_TOPICS, title: "The Mathematics of Maybe: Introduction to Probability", mapId: "pm_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-Probability-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-Probability-Notes.pdf" },
  combine9: { topics: [...QC_A, ...QC_B, ...QC_C, ...QC_D], title: "How Quantities Combine: Understanding Data", mapId: "qc_mindmap", pdfUrl: "/download/downloads/Class-9-Maths-How-Quantities-Combine-Notes.pdf" as string | undefined, pdfName: "Class-9-Maths-How-Quantities-Combine-Notes.pdf" },
  atom9: { topics: [...ATOM_A, ...ATOM_B, ...ATOM_C, ...ATOM_D], title: "Journey Inside the Atom", mapId: "at_mindmap", pdfUrl: "/download/downloads/Class-9-Chemistry-Journey-Inside-the-Atom-Notes.pdf" as string | undefined, pdfName: "Class-9-Chemistry-Journey-Inside-the-Atom-Notes.pdf" },
  bond9: { topics: [...BOND_A, ...BOND_B, ...BOND_C, ...BOND_D], title: "Atomic Foundations of Matter", mapId: "mf_mindmap", pdfUrl: "/download/downloads/Class-9-Chemistry-Atomic-Foundations-of-Matter-Notes.pdf" as string | undefined, pdfName: "Class-9-Chemistry-Atomic-Foundations-of-Matter-Notes.pdf" },
  repro9: { topics: [...REPRO_A, ...REPRO_B, ...REPRO_C, ...REPRO_D], title: "Reproduction: How Life Continues", mapId: "rp_mindmap", pdfUrl: "/download/downloads/Class-9-Biology-Reproduction-How-Life-Continues-Notes.pdf" as string | undefined, pdfName: "Class-9-Biology-Reproduction-How-Life-Continues-Notes.pdf" },
  carbon: { topics: [...CARBON_A, ...CARBON_B, ...CARBON_C, ...CARBON_D], title: "Carbon and its Compounds", mapId: "ch_mindmap", pdfUrl: "/download/downloads/Class-10-Carbon-Compounds-Notes.pdf" as string | undefined, pdfName: "Class-10-Carbon-Compounds-Notes.pdf" },
  acids: { topics: [...ACID_A, ...ACID_B, ...ACID_C, ...ACID_D], title: "Acids, Bases and Salts", mapId: "abs_mindmap", pdfUrl: "/download/downloads/Class-10-Acids-Bases-Salts-Notes.pdf" as string | undefined, pdfName: "Class-10-Acids-Bases-Salts-Notes.pdf" },
  metals: { topics: [...MNM_A, ...MNM_B, ...MNM_C, ...MNM_D], title: "Metals and Non-metals", mapId: "mnm_mindmap", pdfUrl: "/download/downloads/Class-10-Metals-Non-metals-Notes.pdf" as string | undefined, pdfName: "Class-10-Metals-Non-metals-Notes.pdf" },
  environment: { topics: [...ENV_A, ...ENV_B], title: "Our Environment", mapId: "ev_mindmap", pdfUrl: "/download/downloads/Class-10-Our-Environment-Notes.pdf" as string | undefined, pdfName: "Class-10-Our-Environment-Notes.pdf" },
  electricity: { topics: [...ELEC_A, ...ELEC_B, ...ELEC_C, ...ELEC_D], title: "Electricity", mapId: "el_mindmap", pdfUrl: "/download/downloads/Class-10-Electricity-Notes.pdf" as string | undefined, pdfName: "Class-10-Electricity-Notes.pdf" },
  magnetic: { topics: [...MAG_A, ...MAG_B, ...MAG_C], title: "Magnetic Effects of Electric Current", mapId: "mg_mindmap", pdfUrl: "/download/downloads/Class-10-Magnetic-Effects-Notes.pdf" as string | undefined, pdfName: "Class-10-Magnetic-Effects-Notes.pdf" },
  harmony: { topics: insertBeforeRevision([...HARM_A, ...HARM_B, ...HARM_C], DF_HARMONY), title: "How Nature Works in Harmony", mapId: "hm_mindmap", pdfUrl: "/download/downloads/Class-8-Science-How-Nature-Works-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-How-Nature-Works-Notes.pdf" },
  realNumbers: { topics: [...RN_A, ...RN_B, ...RN_C, ...RN_D], title: "Real Numbers", mapId: "rn_mindmap", pdfUrl: "/download/downloads/Class-10-Maths-Real-Numbers-Notes.pdf" as string | undefined, pdfName: "Class-10-Maths-Real-Numbers-Notes.pdf" },
  poly10: { topics: [...PY_A, ...PY_B, ...PY_C, ...PY_D], title: "Polynomials", mapId: "py_mindmap", pdfUrl: "/download/downloads/Class-10-Maths-Polynomials-Notes.pdf" as string | undefined, pdfName: "Class-10-Maths-Polynomials-Notes.pdf" },
  tri10: { topics: [...TRI_A, ...TRI_C, ...TRI_D], title: "Triangles", mapId: "tr_mindmap", pdfUrl: "/download/downloads/Class-10-Maths-Triangles-Notes.pdf" as string | undefined, pdfName: "Class-10-Maths-Triangles-Notes.pdf" },
  circ10: { topics: [...CIR_A, ...CIR_B, ...CIR_C], title: "Circles", mapId: "ci_mindmap", pdfUrl: "/download/downloads/Class-10-Maths-Circles-Notes.pdf" as string | undefined, pdfName: "Class-10-Maths-Circles-Notes.pdf" },
  tales8: { topics: [...TD_A, ...TD_B, ...TD_C, ...TD_D, ...TD_E], title: "Tales by Dots and Lines", mapId: "td_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Tales-by-Dots-and-Lines-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Tales-by-Dots-and-Lines-Notes.pdf" },
  themes8: { topics: [...GT_A, ...GT_B, ...GT_C, ...GT_D, ...GT_E], title: "Exploring Some Geometric Themes", mapId: "gt_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Geometric-Themes-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Geometric-Themes-Notes.pdf" },
  area8: { topics: [...AREA_A, ...AREA_B, ...AREA_C, ...AREA_D, ...AREA_E], title: "Area", mapId: "area_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Area-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Area-Notes.pdf" },
  baudhayana: { topics: [...BP_A, ...BP_B, ...BP_C], title: "Baudhāyana-Pythagoras Theorem", mapId: "bp_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Baudhayana-Pythagoras-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Baudhayana-Pythagoras-Notes.pdf" },
  fractions: { topics: [...FD_A, ...FD_B, ...FD_C], title: "Fractions in Disguise", mapId: "fd_mindmap", pdfUrl: "/download/downloads/Class-8-Maths-Fractions-in-Disguise-Notes.pdf" as string | undefined, pdfName: "Class-8-Maths-Fractions-in-Disguise-Notes.pdf" },
  forces: { topics: insertBeforeRevision([...FO_A, ...FO_B, ...FO_C], DF_FORCES), title: "Exploring Forces", mapId: "fo_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Exploring-Forces-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Exploring-Forces-Notes.pdf" },
  emheat: { topics: insertBeforeRevision([...EM_A, ...EM_B, ...EM_C], DF_ELECTRICITY), title: "Electricity: Magnetic and Heating Effects", mapId: "em_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Electricity-Magnetic-Heating-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Electricity-Magnetic-Heating-Notes.pdf" },
  solutions: { topics: insertBeforeRevision([...SOL_A, ...SOL_B, ...SOL_C], DF_SOLUTIONS), title: "Solutes, Solvents, and Solutions", mapId: "sl_mindmap", pdfUrl: "/download/downloads/Class-8-Science-Solutes-Solvents-Solutions-Notes.pdf" as string | undefined, pdfName: "Class-8-Science-Solutes-Solvents-Solutions-Notes.pdf" },
};

const ICONS: Record<string, React.ElementType> = {
  Work: Sigma, Energy: Sun, "Kinetic energy": Zap, "Potential energy": Zap, Power: Zap, "Simple machines": Network,
  Propagation: Network, "Sound waves": Zap, Characteristics: Sigma, Speed: Zap, Hearing: ListChecks, Reflection: Network,
  Exploration: Network, Models: Atom, Language: ListChecks, Units: Sigma, "Laws and theories": ShieldCheck, Prediction: Brain, Limits: ShieldCheck, Branches: Network,
  "Balanced forces": ListChecks, Friction: Network, "First law": ShieldCheck, "Second law": Sigma, "Third law": Recycle, Systems: Network,
  "Distance and speed": ListChecks, Acceleration: Zap, Graphs: Network, Equations: Sigma, "Circular motion": Recycle, "Motion": Zap,
  Spheres: Network, "Solar energy": Sun, Atmosphere: Atom, Winds: Network, "Ocean currents": Droplets, Cycles: Recycle, "Human impact": Leaf,
  Solutions: Beaker, Homogeneous: FlaskConical, Heterogeneous: Beaker, Colloids: Droplets, "Choosing a method": ListChecks, Numericals: Sigma, Differences: ListChecks, "Important facts": ShieldCheck,
  "Paper folding": ListChecks, "Exponential form": ListChecks, "Laws of exponents": ShieldCheck, "Zero and negative": ListChecks, "Power lines": Network, Combinations: Network, "Powers of 10": ListChecks, "Standard form": ListChecks, Estimation: Brain, Growth: Sprout, "Large numbers": ListChecks, "Number game": Trophy,
  Average: Sigma, "Combining groups": Network, "Weighted mean": ListChecks, "Stacked charts": ListChecks,
  Carbon: Atom, Bonding: Atom, Allotropes: Atom, Hydrocarbons: FlaskConical, "Series and naming": ListChecks, "Classes of compounds": Beaker,
  "Properties and reactions": Flame, "Important compounds": Droplets, Revision: Brain, "Competition Zone": Trophy,
  Indicators: Beaker, "Acids and bases": FlaskConical, "Reactions of acids": Flame, "Reactions of bases": Flame, "Acids and bases in water": Droplets, "pH scale": Atom, "pH in life": Droplets, Salts: ListChecks, "Useful salts": Beaker,
  "Physical properties": Atom, "Chemical properties of metals": Flame, "Reactivity series": ListChecks, "Non-metals": Atom, "Ionic bonding": FlaskConical, Metallurgy: Beaker, Corrosion: Droplets,
  "Current and circuit": Zap, "Potential difference": Zap, Circuits: ListChecks, "Ohm's law": Atom, Resistance: Atom, Series: ListChecks, Parallel: ListChecks, "Heating effect": Flame, "Electric power": Zap, Activities: Beaker,
  Oersted: Zap, Magnets: Atom, "Straight wire": Zap, "Circular loop": Atom, Solenoid: Atom, "Force on a conductor": Zap, "Induced current": Zap, "AC and DC": Zap, "Domestic circuits": Zap,
  Pressure: Atom, "Liquid pressure": Droplets, "Air pressure": Atom, Wind: Network, Storms: Zap, Cyclones: Network,
  "Nature as one system": Leaf, Habitat: Leaf, "Levels of life": Network, "Every organism matters": Network, Interactions: Network, "Producers and consumers": Sun, "Food chains": ListChecks, Decomposers: Recycle, "Migratory birds": Leaf, Balance: Droplets, "Living together": Network, "Gifts of ecosystems": Leaf, Farming: Leaf,
  Mixtures: Beaker, "Solute and solvent": Beaker, Saturation: Beaker, Solubility: Beaker, Gases: Droplets, "Water as solvent": Droplets, "Floating and sinking": Droplets, Density: Atom, "Density and floating": Atom, "Measuring mass": ListChecks, "Measuring volume": ListChecks, "Volume of solids": ListChecks, "Temperature and density": Flame, "Pressure and the Earth": Atom,
  Ecosystem: Leaf, Organisms: Leaf, "Food chain": ListChecks, "Energy flow": Sun, "Food web": Network, Biomagnification: Droplets, "Ozone layer": Sun, Garbage: Recycle,
  Introduction: Zap, "Magnetic effect": Zap, Electromagnet: Atom, Poles: Atom, Strength: Zap, "Earth and magnets": Atom, "Lifting magnet": Zap, Factors: Flame, Appliances: Flame, Safety: ShieldCheck, Cells: Zap, "Lemon cell": Beaker, "Dry cell": Zap, Batteries: Recycle, "Competition Corner": Trophy,
  Interaction: Network, "Types of forces": ListChecks, "Muscular force": Zap, "Magnetic force": Atom, "Electrostatic force": Zap, Gravity: Atom, Weight: Atom, Floating: Droplets, Examples: ListChecks, Force: Zap,
  "Per cent": ListChecks, Fractions: ListChecks, Comparing: ListChecks, "Of a quantity": ListChecks, "Mental maths": Brain, Ratios: ListChecks, "Finding the whole": ListChecks, "More than 100": ListChecks, "Increase and decrease": ListChecks, "Profit and loss": ListChecks, Discount: ListChecks, "Money matters": ListChecks, Interest: ListChecks, Decline: ListChecks, "Tricky percentages": Brain,
  Squares: ListChecks, Isosceles: ListChecks, "Root two": ListChecks, Combining: ListChecks, Proofs: ShieldCheck, Theorem: ShieldCheck, Applications: ListChecks, "Right angle": ListChecks, Triples: ListChecks, History: Brain,
  Rectangles: ListChecks, Paths: ListChecks, Triangles: ListChecks, "Shape changing": Brain, Polygons: ListChecks, Parallelogram: ListChecks, Rhombus: ListChecks, Trapezium: ListChecks, "Real life": ListChecks,
  Solids: ListChecks, Nets: ListChecks, "Shortest path": ListChecks, Projections: ListChecks, Views: ListChecks, Isometric: ListChecks, Competition: Brain,
  Mean: ListChecks, "Changing data": ListChecks, Median: ListChecks, Unknown: Brain, Frequencies: ListChecks, Spreadsheets: ListChecks, Practice: ListChecks, "Line graphs": ListChecks, Infographics: ListChecks, Further: Brain, "Mind map": Network,
  Numbers: ListChecks, "Prime factorisation": ListChecks, "HCF and LCM": ListChecks, "Word problems": ListChecks, "Irrational numbers": ShieldCheck,
  "Early models": Atom, "Gold foil experiment": Zap, "Bohr’s model": Atom, "Subatomic particles": Atom, "Symbols and numbers": ListChecks, "Electrons in shells": Network, Valency: FlaskConical, "Isotopes and isobars": Atom,
  "Elements and compounds": Atom, "Laws of combination": ListChecks, "Covalent bond": Network, "Lewis structures": Atom, "Names and formulae": ListChecks, "Ionic bond": Zap, "Molecular mass": ListChecks,
  Basics: Sprout, "DNA and variation": Dna, "Asexual reproduction": Sprout, "Vegetative propagation": Leaf, "Sexual reproduction": Network, "Flowering plants": Flower2, Animals: Bug, "Human reproduction": Users, "Reproductive health": ShieldCheck,
  Microscope: FlaskConical, "Cell theory": Brain, "Cell membrane": Droplets, "Cell wall": ShieldCheck, "Cell types": Dna, Organelles: Network, "Cell division": Recycle, Meristems: Sprout, "Simple tissues": Leaf, Protection: ShieldCheck, Conduction: Droplets, Epithelium: Users, Connective: Network, Muscles: Zap, Nerves: Brain, Skeleton: Users, Totipotency: Flower2,
  "Polynomial basics": ListChecks, "Value and zero": Sigma, "Graph questions": Network, Factorising: ListChecks, "Zeroes and coefficients": Sigma, "Building polynomials": ListChecks, "Reading the parabola": Network, "Cubic polynomials": Sigma, "Alpha and beta": Sigma, "New polynomials": Recycle, "Unknown coefficient": Brain,
  Classification: Network, "Five kingdoms": Dna, Plants: Leaf, Naming: Sigma, Threats: ShieldCheck,
};

// formulas get subscripts automatically; **bold** makes bold text; _{..} and ^{..} give subscripts and superscripts
function chem(s: string, key: string): React.ReactNode {
  return mt(s, (piece, at) => parseMarkup(fm(piece)).map((g, i) => (g.kind === "sub" ? <sub key={key + at + i}>{g.s}</sub> : g.kind === "sup" ? <sup key={key + at + i}>{g.s}</sup> : <React.Fragment key={key + at + i}>{g.s}</React.Fragment>)));
}
// [a|b] is a stacked fraction (the maths chapters use it); everything else goes through the bold and formula handling
function rich(s: string): React.ReactNode {
  const bits = s.split(/(\[[^\[\]|]+\|[^\[\]|]+\])/);
  if (bits.length === 1) return plainRich(s);
  let bold = false;
  return bits.map((bit, k) => {
    const m = /^\[([^\[\]|]+)\|([^\[\]|]+)\]$/.exec(bit);
    if (m) { const f = <span className="inline-flex flex-col items-center align-middle mx-0.5 leading-none text-[0.88em]"><span className="border-b border-current px-1 pb-0.5">{chem(m[1], "n" + k)}</span><span className="px-1 pt-0.5">{chem(m[2], "d" + k)}</span></span>; return bold ? <b key={k}>{f}</b> : <React.Fragment key={k}>{f}</React.Fragment>; }
    const parts = bit.split("**");
    return <React.Fragment key={k}>{parts.map((p, i) => { if (i > 0) bold = !bold; return bold ? <b key={i}>{chem(p, "fb" + i)}</b> : <React.Fragment key={i}>{chem(p, "ft" + i)}</React.Fragment>; })}</React.Fragment>;
  });
}
function plainRich(s: string): React.ReactNode {
  return s.split("**").map((part, i) => (i % 2 === 1 ? <b key={i}>{chem(part, "b" + i)}</b> : <React.Fragment key={i}>{chem(part, "t" + i)}</React.Fragment>));
}

const Table: React.FC<{ head: string[]; rows: string[][]; light: boolean }> = ({ head, rows, light }) => (
  <div className={`overflow-x-auto rounded-xl border ${light ? "border-slate-200" : "border-slate-800"}`}>
    <table className="w-full text-left border-collapse min-w-[420px]">
      <thead>
        <tr className={`text-[12.5px] font-black uppercase tracking-wider ${light ? "" : "bg-emerald-950/50 text-emerald-200"}`} style={light ? { backgroundColor: "#d1fae5", color: "#064e3b" } : undefined}>
          {head.map((h, i) => <th key={i} className="px-3 py-2 align-top">{rich(h)}</th>)}
        </tr>
      </thead>
      <tbody className={`divide-y ${light ? "divide-slate-200" : "divide-slate-800"}`}>
        {rows.map((r, i) => (
          <tr key={i} className={`text-[14px] font-semibold ${light ? "odd:bg-white even:bg-slate-50" : "odd:bg-slate-950 even:bg-slate-900/60"}`}>
            {r.map((c, j) => <td key={j} className={`px-3 py-2 align-top ${j === 0 ? "font-black" : ""}`}>{rich(c)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Dia: React.FC<{ id: string; max?: number }> = ({ id, max = 480 }) => {
  const f = DIAGRAMS[id];
  const scene = React.useMemo(() => (f ? f() : null), [f]);
  return scene ? <SceneFigure scene={scene} max={max} /> : null;
};

/** a solved example; with options and `hide`, the child tries first and opens the solution */
const Example: React.FC<{ b: Extract<CBlock, { t: "ex" }> }> = ({ b }) => {
  const [open, setOpen] = useState(!b.hide);
  return (
    <div className="bg-emerald-950/25 border border-emerald-500/25 p-4 rounded-xl space-y-2.5">
      <div className="flex items-center gap-2"><Lightbulb className="w-4 h-4 text-emerald-400" /><h4 className="text-sm font-black uppercase tracking-wider text-emerald-300">{b.title}</h4></div>
      <p className="text-[14.5px] font-bold leading-relaxed">{rich(b.q)}</p>
      {b.opts && <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[14px] font-semibold leading-relaxed">{b.opts.map((o, i) => <li key={i}>({"abcd"[i]}) {rich(o)}</li>)}</ul>}
      {b.hide && <button type="button" onClick={() => setOpen(!open)} className="px-3 py-1.5 rounded-lg border border-emerald-500/40 text-[13px] font-black cursor-pointer">{open ? "Hide solution" : "Show solution"}</button>}
      {open && <>
        <ol className="list-decimal pl-5 text-[14px] font-semibold leading-loose space-y-1">{b.steps.map((st, i) => <li key={i}>{rich(st)}</li>)}</ol>
        {b.ans && <p className="text-sm font-black rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-2">Answer: {rich(b.ans)}</p>}
      </>}
    </div>
  );
};

const Block: React.FC<{ b: CBlock; light: boolean; mapId: string }> = ({ b, light, mapId }) => {
  switch (b.t) {
    case "p": return <p className="text-sm font-semibold leading-relaxed">{rich(b.s)}</p>;
    case "h": return <div className="flex items-center gap-2 text-[12.5px] font-black uppercase tracking-wider text-emerald-300 font-mono"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /><span>{b.s.split(/(\([A-Z][A-Za-z₀-₉]*\))/).map((part, i) => <span key={i} className={i % 2 ? "normal-case" : undefined}>{rich(part)}</span>)}</span></div>;
    case "ul": return <ul className="list-disc pl-5 text-sm font-semibold leading-relaxed space-y-2">{b.items.map((it, i) => <li key={i}>{rich(it)}</li>)}</ul>;
    case "ol": return <ol className="list-decimal pl-5 text-sm font-semibold leading-relaxed space-y-2">{b.items.map((it, i) => <li key={i}>{rich(it)}</li>)}</ol>;
    case "table": return <Table head={b.head} rows={b.rows} light={light} />;
    case "anim": return b.id.startsWith("py-") || b.id.startsWith("tr-") || b.id.startsWith("sk-") || b.id.startsWith("ci-") ? <MathAnim id={b.id} /> : <Anim3D id={b.id} />;
    case "dia": return <div className="flex justify-center"><Dia id={b.id} /></div>;
    case "dias": return <div className="flex flex-wrap justify-center gap-4">{b.ids.map((id) => <Dia key={id} id={id} max={b.ids.length > 2 ? 300 : 400} />)}</div>;
    case "mindmap": return <div className="overflow-x-auto"><div className="min-w-[760px]"><Dia id={mapId} max={1000} /></div></div>;
    case "key": return (
      <div className="bg-emerald-950/25 border border-emerald-500/25 p-4 rounded-xl space-y-1.5 font-semibold">
        <h5 className="font-black text-emerald-300 text-[12.5px] uppercase tracking-wider flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> {b.title}</h5>
        <div className="text-[14.5px] leading-relaxed">{rich(b.s)}</div>
      </div>
    );
    case "note": return (
      <div className="bg-amber-950/20 border border-amber-500/10 p-4 rounded-xl space-y-1.5 font-sans font-semibold">
        <h5 className="font-bold text-amber-400 text-[12.5px] uppercase tracking-wider flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> {b.title}</h5>
        <div className="text-[14px] leading-relaxed">{rich(b.s)}</div>
      </div>
    );
    case "eq": return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 space-y-1.5 overflow-x-auto">
        {b.lines.map((l, i) => <p key={i} className="text-[15px] font-bold leading-relaxed whitespace-nowrap">{rich(l)}</p>)}
      </div>
    );
    case "act": return (
      <div className="bg-[#0a1f14] border border-emerald-500/15 p-5 rounded-2xl space-y-3 shadow-md">
        <div className="flex items-center gap-2"><Lightbulb className="w-5 h-5 text-emerald-400" /><h3 className="text-sm font-black uppercase tracking-wider text-emerald-300">{rich(b.title)}</h3></div>
        <div>
          <b className="text-[11.5px] uppercase tracking-wider text-cyan-300 block mb-1">What to do</b>
          <ol className="list-decimal pl-5 text-[14px] font-semibold leading-relaxed space-y-1">{b.steps.map((s, i) => <li key={i}>{rich(s)}</li>)}</ol>
        </div>
        <div>
          <b className="text-[11.5px] uppercase tracking-wider text-cyan-300 block mb-1">What you see</b>
          <ul className="list-disc pl-5 text-[14px] font-semibold leading-relaxed space-y-1">{b.see.map((s, i) => <li key={i}>{rich(s)}</li>)}</ul>
        </div>
        <div>
          <b className="text-[11.5px] uppercase tracking-wider text-cyan-300 block mb-1">Why it happens</b>
          <ul className="list-disc pl-5 text-[14px] font-semibold leading-relaxed space-y-1">{b.why.map((s, i) => <li key={i}>{rich(s)}</li>)}</ul>
        </div>
      </div>
    );
    case "ex": return <Example b={b} />;
    case "qa": return (
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
        <div className="flex items-center gap-2"><MessageCircleQuestion className="w-5 h-5 text-emerald-400" /><h4 className="text-sm font-black uppercase tracking-wider">{b.title || "Check yourself"}</h4></div>
        {b.items.map(([q, a], i) => (
          <div key={i} className="space-y-1">
            <p className="text-[14px] font-black leading-relaxed">Q. {rich(q)}</p>
            <p className="text-[14px] font-semibold leading-relaxed pl-3 border-l-2 border-emerald-500/50">{rich(a)}</p>
          </div>
        ))}
      </div>
    );
  }
};

export function LearnCarbon10({ isLightMode = false, onBack, onCompleteNotes, chapter = "carbon", custom, completeLabel = "Go to Solved Questions" }: { custom?: { topics: CTopic[]; title: string; mapId: string; pdfUrl?: string; pdfName: string }; completeLabel?: string; isLightMode?: boolean; onBack?: () => void; onCompleteNotes?: () => void; chapter?: "carbon" | "acids" | "metals" | "electricity" | "environment" | "magnetic" | "harmony" | "solutions" | "emheat" | "forces" | "fractions" | "baudhayana" | "area8" | "themes8" | "tales8" | "realNumbers" | "poly10" | "tri10" | "circ10" | "atom9" | "bond9" | "repro9" | "combine9" | "powerplay8" | "story8" | "numplay8" | "distribute8" | "propa8" | "propb8" | "algplay8" | "sqc8" | "quad8" | "pressure8" | "keeptime8" | "earth8" | "inv8" | "pn8" | "ec8" | "hl8" | "iv8" | "li8" | "numbers9" | "algebra9" | "linpoly9" | "measure9" | "orient9" | "seq9" | "sv9" | "pm9" }) {
  const CH = custom ?? CHAPTERS[chapter];
  const TOPICS = CH.topics;
  const [activeId, setActiveId] = useState<string>(TOPICS[0].id);
  const idx = Math.max(0, TOPICS.findIndex((t) => t.id === activeId));
  const topic = TOPICS[idx];
  const navBtn = `flex items-center gap-1 px-3 py-1.5 rounded-lg border font-bold text-[13.5px] cursor-pointer transition ${isLightMode ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm" : "bg-slate-900 border-slate-800 text-slate-200 hover:text-white hover:border-slate-700"}`;
  const go = (id: string) => { setActiveId(id); document.getElementById("learn-carbon-main")?.scrollTo({ top: 0 }); };
  const Icon = ICONS[topic.category] || ListChecks;

  return (
    <div className={`flex-1 flex flex-col md:flex-row overflow-hidden h-full transition-colors duration-300 ${isLightMode ? "bg-slate-50" : "bg-[#060b14]"}`} id="learn-carbon-container">
      <div className={`sticky top-0 shrink-0 z-20 p-3 md:hidden w-full ${isLightMode ? "bg-white/95 border-b border-slate-200" : "bg-[#0d1424]/95 border-b border-slate-800"}`}>
        <div className="flex items-center gap-2">
          <select value={activeId} onChange={(e) => go(e.target.value)} className={`flex-1 min-w-0 rounded-lg border px-2 py-2 text-sm font-bold ${isLightMode ? "bg-white border-slate-300 text-slate-800" : "bg-slate-900 border-slate-700 text-slate-100"}`}>
            {TOPICS.map((t, i) => <option key={t.id} value={t.id}>{i + 1}. {t.title}</option>)}
          </select>
          {CH.pdfUrl && <DownloadNotesLink href={CH.pdfUrl} fileName={CH.pdfName} isLightMode={isLightMode} compact />}
        </div>
      </div>

      <aside className={`hidden md:flex md:w-80 shrink-0 flex-col overflow-y-auto select-none ${isLightMode ? "bg-white border-r border-slate-200" : "bg-[#0d1424] border-r border-[#1e293b]"}`}>
        <div className={`p-4 border-b ${isLightMode ? "border-slate-200" : "border-slate-800"}`}>
          <div className="flex items-center gap-2">{custom || chapter === "fractions" || chapter === "baudhayana" || chapter === "area8" || chapter === "themes8" || chapter === "tales8" || chapter === "realNumbers" || chapter === "poly10" || chapter === "tri10" || chapter === "circ10" || chapter === "combine9" || chapter === "numbers9" || chapter === "algebra9" || chapter === "linpoly9" || chapter === "measure9" || chapter === "orient9" || chapter === "seq9" || chapter === "sv9" || chapter === "pm9" || chapter === "powerplay8" || chapter === "story8" || chapter === "numplay8" || chapter === "distribute8" || chapter === "propa8" || chapter === "propb8" || chapter === "algplay8" || chapter === "sqc8" || chapter === "quad8" ? <Sigma className="w-5 h-5 text-emerald-500" /> : chapter === "repro9" ? <Sprout className="w-5 h-5 text-emerald-500" /> : <FlaskConical className="w-5 h-5 text-emerald-500" />}<h3 className={`text-base font-black tracking-wider uppercase ${isLightMode ? "text-slate-800" : "text-slate-100"}`}>{CH.title}</h3></div>
          {CH.pdfUrl && <DownloadNotesLink href={CH.pdfUrl} fileName={CH.pdfName} isLightMode={isLightMode} />}
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {TOPICS.map((t, i) => (
            <button key={t.id} onClick={() => go(t.id)} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all duration-150 ${activeId === t.id ? (isLightMode ? "bg-emerald-50 border border-emerald-300" : "bg-emerald-950/40 border border-emerald-500/30") : "border border-transparent hover:bg-slate-800/40"}`}>
              <span className={`text-[12px] font-black uppercase tracking-widest block ${activeId === t.id ? "text-emerald-400" : "text-slate-500"}`}>{t.category}</span>
              <span className={`text-sm font-bold ${activeId === t.id ? (isLightMode ? "text-emerald-900" : "text-white") : isLightMode ? "text-slate-700" : "text-slate-300"}`}>{i + 1}. {t.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className={`flex-1 overflow-y-auto px-5 py-8 md:px-10 ${isLightMode ? "bg-white" : "bg-[#060b14]"}`} id="learn-carbon-main">
        <style dangerouslySetInnerHTML={{ __html: `
          #learn-carbon-main p, #learn-carbon-main li, #learn-carbon-main span, #learn-carbon-main td, #learn-carbon-main div:not(.bg-white) { color: ${isLightMode ? "#334155" : "#f1f5f9"}; }
          #learn-carbon-main th { color: ${isLightMode ? "#064e3b" : "#a7f3d0"}; }
          #learn-carbon-main b, #learn-carbon-main strong, #learn-carbon-main h1, #learn-carbon-main h2, #learn-carbon-main h3, #learn-carbon-main h4, #learn-carbon-main h5 { color: ${isLightMode ? "#0f172a" : "#ffffff"}; }
          #learn-carbon-main .bg-white, #learn-carbon-main .bg-white * { color: inherit; }
          #learn-carbon-main [data-anim] span { color: inherit; }
          #learn-carbon-main figure figcaption { color: #475569; }
          ${isLightMode ? `#learn-carbon-container .bg-slate-900, #learn-carbon-container .bg-\\[\\#0a1f14\\] { background-color: #ffffff !important; border-color: #cbd5e1 !important; } #learn-carbon-container .bg-emerald-950\\/25 { background-color: #ecfdf5 !important; } #learn-carbon-container .bg-amber-950\\/20 { background-color: #fffbeb !important; }` : ""}
        ` }} />
        <div className="max-w-4xl mx-auto w-full space-y-8 pb-12">
          <div className="space-y-1.5 border-b border-slate-800 pb-4">
            <span className="text-[12px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5"><Icon className="w-3.5 h-3.5" />{topic.category}</span>
            <h1 className="text-2xl font-black tracking-tight leading-tight">{rich(topic.heading)}</h1>
            <p className="text-base font-semibold text-slate-400">{topic.sub}</p>
          </div>

          <div className="space-y-6" key={topic.id}>
            {topic.blocks.map((blk, i) => <Block key={i} b={blk} light={isLightMode} mapId={CH.mapId} />)}
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${isLightMode ? "border-slate-200" : "border-slate-800"}`}>
            {idx > 0 ? <button onClick={() => go(TOPICS[idx - 1].id)} className={navBtn}><ChevronLeft className="w-3 h-3" />Previous Topic</button> : <div />}
            {idx < TOPICS.length - 1
              ? <button onClick={() => go(TOPICS[idx + 1].id)} className={navBtn}>Next Topic<ChevronRight className="w-3 h-3" /></button>
              : onCompleteNotes
                ? <button onClick={onCompleteNotes} className={navBtn}>{completeLabel}<ChevronRight className="w-3 h-3" /></button>
                : onBack && <button onClick={onBack} className={navBtn}>Back to Home<ChevronRight className="w-3 h-3" /></button>}
          </div>
        </div>
      </main>
    </div>
  );
}
