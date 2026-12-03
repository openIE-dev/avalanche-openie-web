export interface OpenLearningModality {
  kind: string;
  title: string;
  url: string;
  accent: 'amber' | 'cyan' | 'indigo';
  scope: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const LEARNING_MODALITIES: OpenLearningModality[] = [
  {
    kind: '01 · Primary Monographs & Proofs',
    title: 'Open Research Papers & LaTeX Twins',
    url: 'https://research.openie.dev/papers/communication-avalanche/',
    accent: 'cyan',
    scope: 'Peer-Citability & Full Methods',
    subtitle: 'Pre-registered protocols, raw CSV/JSON digests, and six-kernel Lean 4.36.0 proofs',
    description:
      'Read the complete methods, pre-registration SHA-256 hashes, explicit scope limits, and negative/withheld findings across The Communication Tool Avalanche, Downward LUT6 Compilation, Deterministic Null, and Metered Commit Gates.',
    highlights: [
      '90 DOI/PMID/arXiv verified primary references in Communication Avalanche',
      'MathGround v82.0.0 (512 MCP tools + 8-tool --core router, 1,032 pillars across 356 waves & 81 gates, 570 6-kernel Lean 4.36.0 proofs) + 189 WaiosProofs Lean theorems + zero-axiom OpenIE.BasisOptimality (17,920-bit N=64 MDL optimum) + 20 Liquid Silicon Lean & 6 Kani proofs',
      'HTML + archival PDF + LaTeX source twins across 35 primary study routes (34 studies + Constellation, 272 localized full-text pages) & 69 Chronicle entries',
    ],
  },
  {
    kind: '02 · Interactive Labs & Observatories',
    title: 'UCB v2.0.0, Study #35 L*_φ, Study #34 Three-Body & 23 Labs',
    url: 'https://cleanroom.openie.dev/workbench/',
    accent: 'amber',
    scope: 'UCB v2.0.0 · 350 Grammars · 23 Labs',
    subtitle: 'UCB v2.0.0 (@ 26f9f2a · 24 crates, 350 grammars & 24/24 standards), Study #35 candidate L*_φ, Study #34 Three-Body, Cleanroom /physical/ & 23 labs',
    description:
      'Step into Universal Coding Basis v2.0.0 (@ 26f9f2a: 24 #[no_std] #[forbid(unsafe_code)] crates, 350 measured grammars with 0 SemanticGenerator residuals — 270/270 canonical Constellation names closed via ucb-arrive + 80 domain/formal/HDL/QEC/DMA/storage/media grammars — & 24/24 Open Standards), Study #35 The Prototypical Ideal Language (/papers/ideal-language-derivation/: retiring 131 as a universal construct headline — keeping census v1 131 surface names strictly as an intermediate surface mapping table distinct from 64 N64 BondWord(u32) compiler generators and derived candidate L*_φ with ~10–12 open primitives & 19 Wave-1 receipts), Study #34 The Three-Body Solution (/papers/three-body-solution/ & ucb-threebody v2.0.0: 265 = 34 + 232 Periodic Stack TBS-F1..F6, Fleming–Wallace v3 selected23, BondWord(u32) 256 B 144/144 BOND-F3 & Landed(m, L), ucb-dreaming FDM-6TIER-v1, apm:128 d=6, Weyl/OTOC/Glynn, D424 IDCT), Study #33 & Cleanroom /physical/, JouleDB v0.40.0 (132 MCP, 67 CAS, FastLanes-1024, SuRF, Binary Fuse + PTHash, 3-table CDC DBSP 101×, 298.9 ms SF=1 & 1.34× SF=10 TPC-H), Commons Scholar v93 (v0.67.0, 78 MCP, /threebody), MathGround v82.0.0 (512 MCP, 570 Lean proofs), Wateringhole v0.91.0 (221 tools), Ferrum v68.0.0 (556 MCP), waibrowser v62.0.0, PSCI Wave 10, and 23 guided browser labs.',
    highlights: [
      'Universal Coding Basis v2.0.0 (@ 26f9f2a, github.com/openIE-dev/universal-coding-basis), Study #35 (/papers/ideal-language-derivation/) & Study #34 (/papers/three-body-solution/): 24 #[no_std] crates, 350 measured grammars (0 residuals), BondWord(u32) 144/144 & candidate L*_φ (~10–12 open primitives, 19 Wave-1 receipts)',
      'Study #33 (@ 652b5b6, research.openie.dev/papers/formulaic-mastery-dreaming/) & Cleanroom /physical/ (cleanroom.openie.dev/physical/): 0.008353 → 431,345.58 rollouts/VIN J on Thor TI INA238, 374 B formula (205× lower drift), 32/32 Searchable World, 28.98 nJ LUT, Kit #20 (8.0× & N* = 4), and flowRS EU 2023/1230 Gate',
      'JouleDB v0.40.0 (132 MCP, 67-format CAS, FastLanes-1024, SuRF, 298.9 ms SF=1 & 1.34× SF=10 TPC-H) + Commons Scholar v93 (v0.67.0, 78 MCP, /threebody) + MathGround v82.0.0 (512 MCP, 570 Lean proofs) + Wateringhole v0.91.0 (221 tools) + 23 Labs (/tutorials/)',
    ],
  },
  {
    kind: '03 · Visual & Audio Explainers',
    title: 'Research TV & Research Radio',
    url: 'https://research.openie.dev/tv/?channel=avalanche',
    accent: 'indigo',
    scope: '40 TV Studies · 200 Films · 29 Radio Eps',
    subtitle: '40 studies (200 films: 160 4-horizon HD + 40 vertical), 40 [G0–G12] source sheets, and 29 multi-voice audio broadcasts',
    description:
      'Watch telescoping 15s / 45s / 90s / 3m + 9:16 vertical visual explainers across 40 Research TV studies (200 plain-language films, 29+ voiced / 50 captioned languages, 46 Braille HTML transcripts, @ a9de8d8 media J/min shunts) or listen to 29 structured Research Radio broadcasts—backed by 25 standalone Apache-2.0 Replication Kits.',
    highlights: [
      'Research TV (/tv/?channel=avalanche): 40 studies (200 films: 160 4-horizon HD + 40 9:16 vertical, 40 [G0–G12] source sheets)',
      'Research Radio (/radio/?desk=avalanche): 29 multi-voice broadcasts covering UCB v2.0.0, Study #35 candidate L*_φ & Study #34 Three-Body Solution (ep29), JouleDB v0.40.0 & MathGround v82 (512 MCP)',
      '25 Standalone Apache-2.0 Replication Kits (/replication/) + 23 Interactive 60fps Labs (/tutorials/) + Planetary Media Blueprint v1.0 (/blueprint/)',
    ],
  },
];

export interface SisterReferenceItem {
  slug: string;
  name: string;
  domain: string;
  altDomain?: string;
  url: string;
  altUrl?: string;
  rungCoord: string;
  phase: 1 | 2;
  topicArea: string;
  formalSignature: string;
  summary: string;
  tvUrl: string;
  radioUrl: string;
}

export const SISTER_REFERENCES: SisterReferenceItem[] = [
  {
    slug: 'research',
    name: 'OpenIE Research Archive',
    domain: 'research.openie.dev',
    url: 'https://research.openie.dev',
    altDomain: 'cleanroom.openie.dev/workbench',
    altUrl: 'https://cleanroom.openie.dev/workbench/',
    rungCoord: 'Primary Archive',
    phase: 2,
    topicArea: 'Monographs, Manifold & Proofs',
    formalSignature: '[E] · [T] · [M] · CalibratedInstrument / OnChipCounter / Estimator',
    summary: 'Full-text research monographs (35 primary study routes: 34 studies + Constellation · 272 localized full-text pages + 40 [G0–G12] source sheets), Chronicle #69, UCB v2.0.0 (@ 26f9f2a: 24 #[no_std] crates, 350 grammars with 0 residuals & 24/24 Open Standards), Study #35 (/papers/ideal-language-derivation/: candidate L*_φ & 19 Wave-1 receipts), Study #34 (/papers/three-body-solution/ & ucb-threebody v2.0.0: BondWord(u32) 144/144 & Fleming–Wallace v3 selected23), Study #33 (@ 652b5b6) & Cleanroom /physical/, JouleDB v0.40.0 (132 MCP, 67 CAS, FastLanes-1024, SuRF, 298.9 ms SF=1 & 1.34× SF=10 TPC-H), Commons Scholar v93 (v0.67.0, 78 MCP, /threebody), MathGround v82.0.0 (512 MCP, 570 Lean proofs), Wateringhole v0.91.0 (221 tools), Ferrum v68.0.0 (556 MCP), waibrowser v62.0.0, PSCI Wave 10, 23 labs, 200 TV films, 29 Radio broadcasts, and 25 Apache-2.0 Kits.',
    tvUrl: 'https://research.openie.dev/tv/?channel=avalanche',
    radioUrl: 'https://research.openie.dev/radio/?desk=avalanche',
  },
  {
    slug: 'stack',
    name: 'The Periodic Stack Overview',
    domain: 'stack.openie.dev',
    url: 'https://stack.openie.dev',
    rungCoord: 'Foundations · R1–R9',
    phase: 2,
    topicArea: 'Information, Game & Mechanism Theory',
    formalSignature: '⟨ Shannon–Landauer · Von Neumann–Nash · Hurwicz–Myerson ⟩',
    summary: 'A teaching map showing how information theory (substrate), game theory (equilibrium wells), and mechanism design (routing) sit relative to physics.',
    tvUrl: 'https://research.openie.dev/tv/?channel=stack',
    radioUrl: 'https://research.openie.dev/radio/?desk=stack',
  },
  {
    slug: 'database',
    name: 'Data & Database Systems',
    domain: 'database.openie.dev',
    url: 'https://database.openie.dev',
    rungCoord: 'Rung 1 · Rung 6',
    phase: 1,
    topicArea: 'Indexing & Frozen Case Stores',
    formalSignature: 'DNULLMM1 · F_NOCACHE · SHA-256 Frozen',
    summary: 'Educational taxonomy of data indexing, write-ahead logs, content-addressed immutability, and O(1) memory-mapped integer lookup tables.',
    tvUrl: 'https://research.openie.dev/tv/?channel=data',
    radioUrl: 'https://research.openie.dev/radio/?desk=data',
  },
  {
    slug: 'knowledge',
    name: 'Knowledge & Epistemic Ledgers',
    domain: 'knowledge.openie.dev',
    url: 'https://knowledge.openie.dev',
    rungCoord: 'Rung 1 · Rung 8',
    phase: 1,
    topicArea: 'Cumulative Cultural Ratchets',
    formalSignature: 'Q(t + 1) ≥ Q(t) · CA-M5 (100% Gen-20 Retention)',
    summary: 'Explores how externalized citations, peer verification, and provenance tags prevent multi-hop cultural drift across generations.',
    tvUrl: 'https://research.openie.dev/tv/?channel=knowledge',
    radioUrl: 'https://research.openie.dev/radio/?desk=knowledge',
  },
  {
    slug: 'synthesis',
    name: 'Program & Structure Synthesis',
    domain: 'synthesis.openie.dev',
    url: 'https://synthesis.openie.dev',
    rungCoord: 'Rung 2 · Rung 7',
    phase: 1,
    topicArea: 'Proposer vs. Verifier Authority',
    formalSignature: 'Proposer(x) ──[ C(z) = 1 ]──▶ SleepCrystallizer',
    summary: 'Studies open-ended generation, burst token speculation, and how candidate synthesis couples safely to deterministic specification checks.',
    tvUrl: 'https://research.openie.dev/tv/?channel=synthesis',
    radioUrl: 'https://research.openie.dev/radio/?desk=synthesis',
  },
  {
    slug: 'proof',
    name: 'Formal Proof & Kernel Assurance',
    domain: 'proof.openie.dev',
    url: 'https://proof.openie.dev',
    rungCoord: 'Rung 3 · Threshold',
    phase: 2,
    topicArea: 'Multi-Kernel Verification',
    formalSignature: '132 Theorems + 5,393 RCE Decls · 6/6 Kernels (bwrap)',
    summary: 'Explains interactive theorem proving, small-kernel soundness, CVE-2026-72844 defenses, and sandboxing six independent Lean 4.36.0 checkers.',
    tvUrl: 'https://research.openie.dev/tv/?channel=proof',
    radioUrl: 'https://research.openie.dev/radio/?desk=proof',
  },
  {
    slug: 'communication',
    name: 'Communication & Channel Gates',
    domain: 'communication.openie.dev',
    url: 'https://communication.openie.dev',
    rungCoord: 'Rung 4 · Rung 8',
    phase: 2,
    topicArea: 'Biological & Cryptographic Channels',
    formalSignature: 'E_{a→b} = (Φ_IR, BLAKE3 + Ed25519, V_gate, θ_b)',
    summary: 'Traces thresholded signaling from bacterial quorum switches and SepJ nanopores to constant-time cryptographic envelopes and SSP flow.',
    tvUrl: 'https://research.openie.dev/tv/?channel=communication',
    radioUrl: 'https://research.openie.dev/radio/?desk=communication',
  },
  {
    slug: 'state',
    name: 'State & Event-Driven Dynamics',
    domain: 'state.openie.dev',
    url: 'https://state.openie.dev',
    rungCoord: 'Rung 6',
    phase: 2,
    topicArea: 'Quiescence & Coalgebraic Bisimulation',
    formalSignature: 'V_u(t) < θ_u ⇒ 0 Firings · RCE T57–T61',
    summary: 'Examines integrate-and-fire kernel event queues, constant-size recurrent state-space duality (Mamba/DeltaNet), and bisimulation equivalence.',
    tvUrl: 'https://research.openie.dev/tv/?channel=state',
    radioUrl: 'https://research.openie.dev/radio/?desk=state',
  },
  {
    slug: 'memory',
    name: 'Memory Hierarchies',
    domain: 'memory.openie.dev',
    url: 'https://memory.openie.dev',
    rungCoord: 'Rung 6 · Rung 7',
    phase: 2,
    topicArea: 'Locality, Bandwidth & BRAM Pages',
    formalSignature: 'O(L²) KV ──▶ 970 MB INT4 NVMe ──▶ 81×RAMB36E2',
    summary: 'Analyzes why data movement dominates compute energy (Horowitz, 2014) and how hierarchical memory maps hot paths into local SRAM/BRAM.',
    tvUrl: 'https://research.openie.dev/tv/?channel=memory',
    radioUrl: 'https://research.openie.dev/radio/?desk=memory',
  },
  {
    slug: 'compute',
    name: 'Compute & Cascade Ordering',
    domain: 'compute.openie.dev',
    url: 'https://compute.openie.dev',
    rungCoord: 'Rung 7 · Rung 9',
    phase: 2,
    topicArea: 'Thermodynamics & Compute Fabrics',
    formalSignature: 'E[J_σ] · {δ_fabric} · Landauer / PRL-2026 & QMA',
    summary: 'Covers substrate-indexed execution {δ_fabric} across CPU, GPU, NPU, Neuromorphic & Thermodynamic silicon, cross-fabric Impedance joule routing, contested Landauer bounds (PRL-2026) & Symbolic Irreversibility (QMA), and Simon–Kadane cascades.',
    tvUrl: 'https://research.openie.dev/tv/?channel=compute',
    radioUrl: 'https://research.openie.dev/radio/?desk=compute',
  },
  {
    slug: 'agent',
    name: 'Multi-Paradigm Agency',
    domain: 'agent.openie.dev',
    url: 'https://agent.openie.dev',
    rungCoord: 'Rung 5 → Rung 8',
    phase: 2,
    topicArea: 'Sovereignty & Specialist Ecologies',
    formalSignature: 'DES-10 (98/100) · g_i(s_i, m) ∈ {0, 1}',
    summary: 'Studies why isolated single-paradigm agents plateau and how local opt-in invariants preserve participant autonomy in multi-agent networks.',
    tvUrl: 'https://research.openie.dev/tv/?channel=agent',
    radioUrl: 'https://research.openie.dev/radio/?desk=agent',
  },
  {
    slug: 'energy',
    name: 'Energy & Hardware Metrology',
    domain: 'energy.openie.dev',
    url: 'https://energy.openie.dev',
    rungCoord: 'Rung 6 · Rung 9',
    phase: 2,
    topicArea: 'Shunts, Counters & Acquisition Classes',
    formalSignature: 'CalibratedInstrument ⊥ OnChipCounter ⊥ Estimator (Falsifier 6)',
    summary: 'Methodological guide to measuring computational joules honestly with declared uncertainty across CalibratedInstrument DC shunts (INA238/INA3221), OnChipCounter telemetry (RAPL, NVML, ACPI SPBM), and Estimator RTL traces (measured_j ≠ reported_j ≠ est_j).',
    tvUrl: 'https://research.openie.dev/tv/?channel=energy',
    radioUrl: 'https://research.openie.dev/radio/?desk=energy',
  },
];
