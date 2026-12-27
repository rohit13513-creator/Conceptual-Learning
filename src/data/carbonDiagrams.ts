import { MNM_DIAGRAMS } from "./mnmDiagrams";
import { ACID_DIAGRAMS } from "./acidDiagrams";
import { ELEC_DIAGRAMS } from "./elecDiagrams";
import { ELEC_DIAGRAMS_2 } from "./elecDiagrams2";
import { ELEC_DIAGRAMS_3 } from "./elecDiagrams3";
import { ENV_DIAGRAMS } from "./envDiagrams";
import { MAG_DIAGRAMS } from "./magDiagrams";
import { HARM_DIAGRAMS_1 } from "./harmDiagrams";
import { HARM_DIAGRAMS_2 } from "./harmDiagrams2";
import { SOL_DIAGRAMS_1 } from "./solDiagrams";
import { SOL_DIAGRAMS_2 } from "./solDiagrams2";
import { EM_DIAGRAMS_1 } from "./emDiagrams";
import { EM_DIAGRAMS_2 } from "./emDiagrams2";
import { FO_DIAGRAMS_1 } from "./foDiagrams";
import { FO_DIAGRAMS_2 } from "./foDiagrams2";
import { PW_DIAGRAMS } from "./pwDiagrams";
import { KT_DIAGRAMS } from "./ktDiagrams";
import { INV_DIAGRAMS } from "./invDiagrams";
import { PN_DIAGRAMS } from "./pnDiagrams";
import { EC_DIAGRAMS } from "./ecDiagrams";
import { HL_DIAGRAMS } from "./hlDiagrams";
import { IV_DIAGRAMS } from "./ivDiagrams";
import { LI_DIAGRAMS } from "./liDiagrams";
import { EH_DIAGRAMS } from "./ehDiagrams";
import { MIX_DIAGRAMS } from "./mixDiagrams";
import { EARTH_DIAGRAMS } from "./earthDiagrams";
import { DIVER_DIAGRAMS } from "./diverDiagrams";
import { TISSUE_DIAGRAMS } from "./tissueDiagrams";
import { CELL_DIAGRAMS } from "./cellDiagrams";
import { FOUNDATIONS_DIAGRAMS } from "./foundationsDiagrams";
import { SOUND_DIAGRAMS } from "./soundDiagrams";
import { ENERGY_DIAGRAMS } from "./energyDiagrams";
import { FORCES_DIAGRAMS } from "./forcesDiagrams";
import { MOTION_DIAGRAMS } from "./motionDiagrams";
import { FD_DIAGRAMS } from "./fdDiagrams";
import { BP_DIAGRAMS } from "./bpDiagrams";
import { AREA_DIAGRAMS_1 } from "./areaDiagrams";
import { AREA_DIAGRAMS_2 } from "./areaDiagrams2";
import { GT_DIAGRAMS_1 } from "./gtDiagrams";
import { GT_DIAGRAMS_2 } from "./gtDiagrams2";
import { TD_DIAGRAMS_1 } from "./tdDiagrams";
import { TD_DIAGRAMS_2 } from "./tdDiagrams2";
import { RN_DIAGRAMS } from "./rnDiagrams";
import { PY_DIAGRAMS } from "./pyDiagrams";
import { TRI_DIAGRAMS } from "./triDiagrams";
import { CIR_DIAGRAMS } from "./cirDiagrams";
import { ATOM_DIAGRAMS } from "./atomDiagrams";
import { BOND_DIAGRAMS } from "./bondDiagrams";
import { REPRO_DIAGRAMS } from "./reproDiagrams";
import { QC_DIAGRAMS } from "./qcDiagrams";
import { PP_DIAGRAMS } from "./ppDiagrams";
import { SN_DIAGRAMS } from "./snDiagramsAll";
import { NP_DIAGRAMS } from "./npDiagramsAll";
import { DM_DIAGRAMS } from "./dmDiagramsAll";
import { PA_DIAGRAMS } from "./paDiagramsAll";
import { PB_DIAGRAMS } from "./pbDiagramsAll";
import { AP_DIAGRAMS } from "./apDiagramsAll";
import { WN_DIAGRAMS } from "./wnDiagrams";
import { AI_DIAGRAMS } from "./aiDiagrams";
import { LP_DIAGRAMS } from "./lpDiagrams";
import { MS_DIAGRAMS } from "./msDiagrams";
import { OR_DIAGRAMS } from "./orDiagrams";
import { SG_DIAGRAMS } from "./sgDiagrams";
import { SV_DIAGRAMS } from "./svDiagrams";
import { PM_DIAGRAMS } from "./pmDiagrams";
import { SQ_DIAGRAMS } from "./sqDiagrams";
import { QD_DIAGRAMS } from "./qdDiagrams";
import { Scene } from "../components/sceneKit";
import { LEWIS } from "../components/chemLewis";
import { mol, alkane, cyc, scheme, skeleton, C_, O_, H_, ChainAtom } from "../components/chemMol";

export const DIAGRAMS: Record<string, () => Scene> = {};
export const add = (id: string, f: () => Scene) => { DIAGRAMS[id] = f; };

const A = (el: string, o: Partial<ChainAtom> = {}): ChainAtom => ({ el, ...o });
const Me = "CH3";

// ── electron dot structures ──
Object.entries(LEWIS).forEach(([k, f]) => add("lewis_" + k, f));
import { LEWIS_RINGS } from "../components/chemLewis";
Object.entries(LEWIS_RINGS).forEach(([k, f]) => add("lewis_" + k, f));

// ── expanded structures: alkanes ──
add("m_methane", () => alkane(1, "Methane, CH₄"));
add("m_ethane", () => alkane(2, "Ethane, C₂H₆"));
add("m_propane", () => alkane(3, "Propane, C₃H₈"));
add("m_butane", () => alkane(4, "Butane, C₄H₁₀"));
add("m_isobutane", () => mol([C_(), C_({ up: Me }), C_()], "2-Methylpropane (isobutane), C₄H₁₀"));
add("m_pentane", () => alkane(5, "Pentane, C₅H₁₂"));
add("m_isopentane", () => mol([C_(), C_({ up: Me }), C_(), C_()], "2-Methylbutane, C₅H₁₂"));
add("m_neopentane", () => mol([C_(), C_({ up: Me, down: Me }), C_()], "2,2-Dimethylpropane, C₅H₁₂"));
add("m_hexane", () => alkane(6, "Hexane, C₆H₁₄"));
add("m_2mpentane", () => mol([C_(), C_({ up: Me }), C_(), C_(), C_()], "2-Methylpentane, C₆H₁₄"));
add("m_3mpentane", () => mol([C_(), C_(), C_({ up: Me }), C_(), C_()], "3-Methylpentane, C₆H₁₄"));
add("m_23dmbutane", () => mol([C_(), C_({ up: Me }), C_({ down: Me }), C_()], "2,3-Dimethylbutane, C₆H₁₄"));
add("m_22dmbutane", () => mol([C_(), C_({ up: Me, down: Me }), C_(), C_()], "2,2-Dimethylbutane, C₆H₁₄"));
// alkenes
add("m_ethene", () => mol([C_({ bond: 2 }), C_()], "Ethene, C₂H₄"));
add("m_propene", () => mol([C_({ bond: 2 }), C_(), C_()], "Propene, C₃H₆"));
add("m_but1ene", () => mol([C_({ bond: 2 }), C_(), C_(), C_()], "But-1-ene, C₄H₈"));
add("m_but2ene", () => mol([C_(), C_({ bond: 2 }), C_(), C_()], "But-2-ene, C₄H₈"));
add("m_2mpropene", () => mol([C_({ bond: 2 }), C_({ up: Me }), C_()], "2-Methylpropene, C₄H₈"));
// alkynes
add("m_ethyne", () => mol([C_({ bond: 3 }), C_()], "Ethyne, C₂H₂"));
add("m_propyne", () => mol([C_({ bond: 3 }), C_(), C_()], "Propyne, C₃H₄"));
add("m_but1yne", () => mol([C_({ bond: 3 }), C_(), C_(), C_()], "But-1-yne, C₄H₆"));
add("m_but2yne", () => mol([C_(), C_({ bond: 3 }), C_(), C_()], "But-2-yne, C₄H₆"));
// rings
add("m_cyclopropane", () => cyc(3, "Cyclopropane, C₃H₆"));
add("m_cyclobutane", () => cyc(4, "Cyclobutane, C₄H₈"));
add("m_cyclopentane", () => cyc(5, "Cyclopentane, C₅H₁₀"));
add("m_cyclohexane", () => cyc(6, "Cyclohexane, C₆H₁₂"));
add("m_benzene", () => cyc(6, "Benzene, C₆H₆", "benzene"));
// haloalkanes
add("m_chloromethane", () => mol([C_(), A("Cl")], "Chloromethane, CH₃Cl"));
add("m_dichloromethane", () => mol([C_({ up: "Cl", down: "Cl" })], "Dichloromethane, CH₂Cl₂"));
add("m_chloroform", () => mol([C_({ up: "Cl", down: "Cl" }), A("Cl")], "Trichloromethane (chloroform), CHCl₃"));
add("m_ccl4", () => mol([A("Cl"), C_({ up: "Cl", down: "Cl" }), A("Cl")], "Tetrachloromethane, CCl₄"));
add("m_chloroethane", () => mol([C_(), C_(), A("Cl")], "Chloroethane, C₂H₅Cl"));
add("m_1chloropropane", () => mol([C_(), C_(), C_(), A("Cl")], "1-Chloropropane, C₃H₇Cl"));
add("m_2chloropropane", () => mol([C_(), C_({ up: "Cl" }), C_()], "2-Chloropropane, C₃H₇Cl"));
// alcohols
add("m_methanol", () => mol([C_(), O_(), H_()], "Methanol, CH₃OH"));
add("m_ethanol", () => mol([C_(), C_(), O_(), H_()], "Ethanol, C₂H₅OH"));
add("m_propan1ol", () => mol([C_(), C_(), C_(), O_(), H_()], "Propan-1-ol, C₃H₇OH"));
add("m_propan2ol", () => mol([C_(), C_({ up: "OH" }), C_()], "Propan-2-ol, C₃H₇OH"));
add("m_butan1ol", () => mol([C_(), C_(), C_(), C_(), O_(), H_()], "Butan-1-ol, C₄H₉OH"));
add("m_glycerol", () => mol([C_({ up: "OH" }), C_({ up: "OH" }), C_({ up: "OH" })], "Glycerol (propane-1,2,3-triol), C₃H₈O₃"));
// aldehydes, ketones
add("m_methanal", () => mol([C_({ up: "=O" })], "Methanal, HCHO"));
add("m_ethanal", () => mol([C_(), C_({ up: "=O" })], "Ethanal, CH₃CHO"));
add("m_propanal", () => mol([C_(), C_(), C_({ up: "=O" })], "Propanal, C₂H₅CHO"));
add("m_butanal", () => mol([C_(), C_(), C_(), C_({ up: "=O" })], "Butanal, C₃H₇CHO"));
add("m_propanone", () => mol([C_(), C_({ up: "=O" }), C_()], "Propanone (acetone), CH₃COCH₃"));
add("m_butanone", () => mol([C_(), C_({ up: "=O" }), C_(), C_()], "Butanone, CH₃COC₂H₅"));
add("m_pentan2one", () => mol([C_(), C_({ up: "=O" }), C_(), C_(), C_()], "Pentan-2-one, C₅H₁₀O"));
add("m_pentan3one", () => mol([C_(), C_(), C_({ up: "=O" }), C_(), C_()], "Pentan-3-one, C₅H₁₀O"));
// acids, esters, ethers
add("m_methanoic", () => mol([H_(), C_({ up: "=O" }), O_(), H_()], "Methanoic acid, HCOOH"));
add("m_ethanoic", () => mol([C_(), C_({ up: "=O" }), O_(), H_()], "Ethanoic acid, CH₃COOH"));
add("m_propanoic", () => mol([C_(), C_(), C_({ up: "=O" }), O_(), H_()], "Propanoic acid, C₂H₅COOH"));
add("m_methylmethanoate", () => mol([H_(), C_({ up: "=O" }), O_(), C_()], "Methyl methanoate, HCOOCH₃"));
add("m_methylethanoate", () => mol([C_(), C_({ up: "=O" }), O_(), C_()], "Methyl ethanoate, CH₃COOCH₃"));
add("m_ethylethanoate", () => mol([C_(), C_({ up: "=O" }), O_(), C_(), C_()], "Ethyl ethanoate, CH₃COOC₂H₅"));
add("m_dimethylether", () => mol([C_(), O_(), C_()], "Methoxymethane (dimethyl ether), CH₃OCH₃"));
add("m_methoxyethane", () => mol([C_(), O_(), C_(), C_()], "Methoxyethane, CH₃OC₂H₅"));
add("m_diethylether", () => mol([C_(), C_(), O_(), C_(), C_()], "Ethoxyethane (diethyl ether), C₂H₅OC₂H₅"));
add("m_water", () => mol([H_(), O_(), H_()], "Water, H₂O"));

// ── functional groups (R is the rest of the molecule) ──
const R = (): ChainAtom => A("R"), R2 = (): ChainAtom => A("R'");
add("fg_halo", () => mol([R(), A("Cl")], "Halo group: R–Cl"));
add("fg_alcohol", () => mol([R(), O_(), H_()], "Alcohol: R–OH"));
add("fg_aldehyde", () => mol([R(), C_({ up: "=O" }), H_()], "Aldehyde: R–CHO"));
add("fg_ketone", () => mol([R(), C_({ up: "=O" }), R2()], "Ketone: R–CO–R′"));
add("fg_acid", () => mol([R(), C_({ up: "=O" }), O_(), H_()], "Carboxylic acid: R–COOH"));
add("fg_ester", () => mol([R(), C_({ up: "=O" }), O_(), R2()], "Ester: R–COO–R′"));
add("fg_ether", () => mol([R(), O_(), R2()], "Ether: R–O–R′"));

// ── steps in drawing a structure ──
add("step_ethane", () => scheme([[mol([A("C", { noH: true }), A("C", { noH: true })], "Step 1: join the carbons"), "->", mol([C_(), C_()], "Step 2: add hydrogens")]], "Ethane, C₂H₆"));
add("step_ethene", () => scheme([[mol([A("C", { noH: true }), A("C", { noH: true })], "Step 1: join the carbons"), "->", mol([C_({ up: "H", down: "H", noH: true }), C_({ up: "H", down: "H", noH: true })], "Step 2: one valency left on each C"), "->", mol([C_({ bond: 2 }), C_()], "Step 3: double bond")]], "Ethene, C₂H₄"));

// ── numbering of a chain for naming ──
add("nm_but1ene", () => skeleton(4, { dbl: [1], caption: "But-1-ene: the double bond gets the lowest number" }));
add("nm_3mbut1ene", () => skeleton(4, { dbl: [1], subs: [{ at: 3, text: "CH_{3}" }], caption: "3-Methylbut-1-ene" }));
add("nm_2chloropropane", () => skeleton(3, { subs: [{ at: 2, text: "Cl" }], caption: "2-Chloropropane" }));
add("nm_4e2mhexane", () => skeleton(6, { subs: [{ at: 2, text: "CH_{3}" }, { at: 4, text: "C_{2}H_{5}" }], caption: "4-Ethyl-2-methylhexane" }));

// ── reactions drawn with structures ──
add("rx_hydrogenation", () => scheme([[mol([C_({ bond: 2 }), C_()], "Ethene"), "+", mol([H_(), H_()], "Hydrogen"), "->Ni catalyst", mol([C_(), C_()], "Ethane")]], "Hydrogenation: unsaturated → saturated"));
add("rx_chlorination", () => scheme([[mol([C_()], "Methane"), "+", mol([A("Cl"), A("Cl")], "Chlorine"), "->Sunlight", mol([C_(), A("Cl")], "Chloromethane"), "+", mol([H_(), A("Cl")], "HCl")]], "Substitution: Cl replaces H"));
add("rx_oxidation", () => scheme([[mol([C_(), C_(), O_(), H_()], "Ethanol"), "->[O] alk. KMnO₄", mol([C_(), C_({ up: "=O" }), O_(), H_()], "Ethanoic acid")]], "Oxidation of ethanol"));
add("rx_dehydration", () => scheme([[mol([C_(), C_(), O_(), H_()], "Ethanol"), "->conc. H₂SO₄, 443 K", mol([C_({ bond: 2 }), C_()], "Ethene"), "+", mol([H_(), O_(), H_()], "Water")]], "Dehydration of ethanol"));
add("rx_ester", () => scheme([[mol([C_(), C_({ up: "=O" }), O_(), H_()], "Ethanoic acid"), "+", mol([C_(), C_(), O_(), H_()], "Ethanol")], ["<>conc. H₂SO₄ (acid catalyst)"], [mol([C_(), C_({ up: "=O" }), O_(), C_(), C_()], "Ethyl ethanoate (ester)"), "+", mol([H_(), O_(), H_()], "Water")]], "Esterification"));

// ── laboratory pictures ──
import { limewaterTest, bunsenFlames, sootActivity, oilTrap, tubeRow, esterBath } from "../components/chemApparatus";
add("ap_limewater_burn", () => limewaterTest(["Compound burning", "in oxygen"], "Test for carbon: the gas turns limewater milky"));
add("ap_limewater_acid", () => limewaterTest(["Sodium carbonate +", "dilute ethanoic acid"], "Ethanoic acid with a carbonate: the gas turns limewater milky"));
add("ap_bunsen", () => bunsenFlames());
add("ap_soot", () => sootActivity());
add("ap_oiltrap", () => oilTrap());
add("ap_bromine", () => tubeRow([
  { name: ["Bromine water", "+ butter"], level: 0.55, liquid: "#fdba74" },
  { name: ["Bromine water", "+ cooking oil"], level: 0.55, liquid: "#f8fafc" },
], "Bromine water test: saturated (left) and unsaturated (right)"));
add("ap_ph", () => tubeRow([
  { name: ["Dilute HCl", "universal indicator: red", "pH about 1–2"], level: 0.6, liquid: "#f87171" },
  { name: ["Dilute ethanoic acid", "universal indicator: orange", "pH about 3–4"], level: 0.6, liquid: "#fdba74" },
], "Comparing two acids with universal indicator", 11.5));
add("ap_soap_oil", () => tubeRow([
  { name: ["A", "water + oil"], layers: [["#bfdbfe", 0.7], ["#fde68a", 0.3]], level: 0.7 },
  { name: ["B", "water + oil + soap"], level: 0.7, liquid: "#f1f5f9", emulsion: true },
], "Soap helps oil mix with water (after shaking and standing)"));
add("ap_hard", () => tubeRow([
  { name: ["Soft water + soap", "plenty of foam"], level: 0.6, liquid: "#bfdbfe", foam: true },
  { name: ["Hard water + soap", "curdy white scum"], level: 0.6, liquid: "#dbeafe", curds: true },
], "Soap in soft water and in hard water"));
add("ap_hard_detergent", () => tubeRow([
  { name: ["Hard water + soap", "curdy scum, little foam"], level: 0.6, liquid: "#dbeafe", curds: true },
  { name: ["Hard water + detergent", "plenty of foam"], level: 0.6, liquid: "#bfdbfe", foam: true },
], "Soap and detergent in hard water", 11.5));
add("ap_sodium", () => tubeRow([
  { name: ["Ethanol + small piece", "of sodium"], level: 0.55, liquid: "#e0f2fe", piece: true, bubbles: 3, match: true },
], "Ethanol with sodium: hydrogen gas is given off"));
add("ap_ester", () => esterBath());

// ── allotropes and soaps ──
import { diamondUnit, graphiteSheet, graphiteLayers, c60, soapMolecule, soapSurface, micelle, soapCleaning } from "../components/chemStructures";
add("st_diamond", () => diamondUnit());
add("st_graphite_sheet", () => graphiteSheet());
add("st_graphite_layers", () => graphiteLayers());
add("st_c60", () => c60());
add("sp_molecule", () => soapMolecule());
add("sp_surface", () => soapSurface());
add("sp_micelle", () => micelle(true));
add("sp_micelle_hc", () => micelle(false));
add("sp_cleaning", () => soapCleaning());

// ── charts ──
import { hydrocarbonTree, homologousLadder, reactionMap, chapterMindMap } from "../components/chemCharts";
add("ch_tree", () => hydrocarbonTree());
add("ch_ladder", () => homologousLadder());
add("ch_reactions", () => reactionMap());
add("ch_mindmap", () => chapterMindMap());
import { boilingPoints } from "../components/chemCharts";
add("ch_bp", () => boilingPoints());
add("m_hexyne", () => mol([C_(), C_(), C_(), C_(), C_({ bond: 3 }), C_()], "Hex-1-yne, C₆H₁₀"));

// ── groups of structures used in the question bank ──
const D = (id: string) => DIAGRAMS[id]();
add("cmp_c4", () => scheme([[D("m_butane")], [D("m_isobutane")]], "The two isomers of C₄H₁₀"));
add("cmp_c5", () => scheme([[D("m_pentane")], [D("m_isopentane")], [D("m_neopentane")]], "The three isomers of C₅H₁₂"));
add("cmp_c3h8o", () => scheme([[D("m_propan1ol")], [D("m_propan2ol")], [D("m_methoxyethane")]], "The three isomers of C₃H₈O"));
add("cmp_c3h6o", () => scheme([[D("m_propanal")], [D("m_propanone")]], "Functional isomers: C₃H₆O"));
add("cmp_c4h8", () => scheme([[D("m_but1ene")], [D("m_but2ene")], [D("m_2mpropene")]], "Alkene isomers of C₄H₈"));
add("cmp_c2h6o", () => scheme([[D("m_ethanol")], [D("m_dimethylether")]], "Functional isomers: C₂H₆O"));

// Class X Acids, Bases and Salts diagrams
Object.assign(DIAGRAMS, ACID_DIAGRAMS);

// Class X Metals and Non-metals diagrams
Object.assign(DIAGRAMS, MNM_DIAGRAMS);

// Class X Physics, Electricity diagrams (circuits and graphs)
Object.assign(DIAGRAMS, ELEC_DIAGRAMS, ELEC_DIAGRAMS_2, ELEC_DIAGRAMS_3);

// Class X Science, Our Environment diagrams
Object.assign(DIAGRAMS, ENV_DIAGRAMS);
Object.assign(DIAGRAMS, MAG_DIAGRAMS);
Object.assign(DIAGRAMS, HARM_DIAGRAMS_1, HARM_DIAGRAMS_2);
Object.assign(DIAGRAMS, SOL_DIAGRAMS_1, SOL_DIAGRAMS_2);
Object.assign(DIAGRAMS, EM_DIAGRAMS_1, EM_DIAGRAMS_2);
Object.assign(DIAGRAMS, FO_DIAGRAMS_1, FO_DIAGRAMS_2);
Object.assign(DIAGRAMS, FD_DIAGRAMS);
Object.assign(DIAGRAMS, PW_DIAGRAMS);
Object.assign(DIAGRAMS, KT_DIAGRAMS);
Object.assign(DIAGRAMS, INV_DIAGRAMS);
Object.assign(DIAGRAMS, PN_DIAGRAMS);
Object.assign(DIAGRAMS, EC_DIAGRAMS);
Object.assign(DIAGRAMS, HL_DIAGRAMS);
Object.assign(DIAGRAMS, IV_DIAGRAMS);
Object.assign(DIAGRAMS, LI_DIAGRAMS);
Object.assign(DIAGRAMS, EH_DIAGRAMS);
Object.assign(DIAGRAMS, BP_DIAGRAMS);
Object.assign(DIAGRAMS, AREA_DIAGRAMS_1, AREA_DIAGRAMS_2);
Object.assign(DIAGRAMS, GT_DIAGRAMS_1, GT_DIAGRAMS_2);
Object.assign(DIAGRAMS, TD_DIAGRAMS_1, TD_DIAGRAMS_2);
Object.assign(DIAGRAMS, RN_DIAGRAMS);
Object.assign(DIAGRAMS, PY_DIAGRAMS);
Object.assign(DIAGRAMS, TRI_DIAGRAMS);
Object.assign(DIAGRAMS, CIR_DIAGRAMS);
Object.assign(DIAGRAMS, ATOM_DIAGRAMS);
Object.assign(DIAGRAMS, BOND_DIAGRAMS);
Object.assign(DIAGRAMS, REPRO_DIAGRAMS);
Object.assign(DIAGRAMS, QC_DIAGRAMS);
Object.assign(DIAGRAMS, PP_DIAGRAMS);
Object.assign(DIAGRAMS, SN_DIAGRAMS);
Object.assign(DIAGRAMS, NP_DIAGRAMS);
Object.assign(DIAGRAMS, DM_DIAGRAMS);
Object.assign(DIAGRAMS, PA_DIAGRAMS);
Object.assign(DIAGRAMS, PB_DIAGRAMS);
Object.assign(DIAGRAMS, AP_DIAGRAMS);
Object.assign(DIAGRAMS, WN_DIAGRAMS);
Object.assign(DIAGRAMS, AI_DIAGRAMS);
Object.assign(DIAGRAMS, LP_DIAGRAMS);
Object.assign(DIAGRAMS, MS_DIAGRAMS);
Object.assign(DIAGRAMS, OR_DIAGRAMS);
Object.assign(DIAGRAMS, SG_DIAGRAMS);
Object.assign(DIAGRAMS, SV_DIAGRAMS);
Object.assign(DIAGRAMS, PM_DIAGRAMS);
Object.assign(DIAGRAMS, SQ_DIAGRAMS);
Object.assign(DIAGRAMS, QD_DIAGRAMS);
Object.assign(DIAGRAMS, MIX_DIAGRAMS);
Object.assign(DIAGRAMS, EARTH_DIAGRAMS);
Object.assign(DIAGRAMS, DIVER_DIAGRAMS);
Object.assign(DIAGRAMS, TISSUE_DIAGRAMS);
Object.assign(DIAGRAMS, CELL_DIAGRAMS);
Object.assign(DIAGRAMS, FOUNDATIONS_DIAGRAMS);
Object.assign(DIAGRAMS, SOUND_DIAGRAMS);
Object.assign(DIAGRAMS, ENERGY_DIAGRAMS);
Object.assign(DIAGRAMS, FORCES_DIAGRAMS);
Object.assign(DIAGRAMS, MOTION_DIAGRAMS);
