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
      '189 choice-free WaiosProofs Lean 4.36.0 theorems (115 Quad-Stack Horizon H65) + zero-axiom OpenIE.BasisOptimality (17,920-bit N=64 MDL optimum) + 20 Liquid Silicon Lean & 6 Kani proofs',
      'HTML + archival PDF + LaTeX source twins across 31 full 9-language flagship studies (248 translations) & 66 Chronicle entries',
    ],
  },
  {
    kind: '02 · Interactive Labs & Observatories',
    title: 'Kepler G0, UCB v1.2.0 + LSP, FormJEPA & 19 Labs',
    url: 'https://cleanroom.openie.dev/workbench/',
    accent: 'amber',
    scope: 'UCB v1.2.0 · FormJEPA 5.71× · 19 Labs',
    subtitle: 'Priority-9 FormJEPA (12.23 J measured_j), UCB v1.2.0 (@ 478b769 · 17 crates, 286 grammars, N=64 MDL proof & sub-16 ms LSP), Lux v0.3.0 & 19 labs',
    description:
      'Step into Kepler vs Tycho & Priority-9 FormJEPA Fabric Schedules (Jetson AGX Thor TI INA238 12.226 J measured_j: 5.83× faster & 5.71× lower measured_j vs LLM mutex/channel, 1.15× vs hand-tuned), Universal Coding Basis v1.2.0 (@ 478b769: 17 #![no_std] crates, 286 measured grammars, zero-axiom Lean OpenIE.BasisOptimality N=64 17,920-bit MDL optimum + Kani, HierFormJepa Q16.16 airlock, sub-16 ms Edit-Time LSP, R-PRICE-1 & Proposition E4 3/384 = 0.78%), Lux v0.3.0 (~124 µs CDP, 190/190), Liquid Silicon Phases 1–9 (46,918-MOSFET SkyWater 130nm SPICE & 5-vendor quorum), Horizon H65 43-PD seL4, JouleDB v0.36.0, Commons Scholar v86, and 19 guided browser labs.',
    highlights: [
      'Kepler vs Tycho & Priority-9 FormJEPA Benchmark (cleanroom.openie.dev/how/#kepler-satiation-infographic): Thor TI INA238 12.23 J measured_j where Admit_fabric(σ) rejected 4/4 invalid schedules (0 false admissions) and crystallized a 16 KiB L1D-fused CommutingPar schedule achieving 5.83× faster & 5.71× lower measured_j vs LLM mutex/channel (69.75 J → 12.23 J) and 1.14× faster & 1.15× lower measured_j vs hand-tuned 2-pass sharded (14.09 J → 12.23 J) (4c2f11a0… bit-exact on M3 Ultra)',
      'Universal Coding Basis v1.2.0 (@ 478b769, github.com/openIE-dev/universal-coding-basis): 17 #![no_std] crates adding ucb-cospan v1.1.0 SI linker, Vest wire combinators, WIT linear handles, JouleContract v0.8.0 & ucb-fabric v1.2.0 R1–R5; 286 measured grammars; zero-axiom Lean OpenIE.BasisOptimality N=64 MDL proof + Kani; sub-16 ms LSP; Proposition E4 (3/384 = 0.78%); 400/400 cleanroom/spec v1 float parity & Lux v0.3.0 (~124 µs Chrome CDP, 190/190 tests)',
      'Liquid Silicon Phases 1–9 (post-layout 46,918-MOSFET SkyWater 130nm GDSII + OpenRCX SPEF ngspice 47 sign-off 498eb273… at 43 pJ/vec, 5-vendor BFT quorum, 1-bit Bonsai-1.7B 4,999.8× lower measured_j) + Horizon H65 (43-PD 3.81 MiB seL4, 28 zero-RW gates, 744/744 cold boots, DMA-BUF QnnMem 2.09×, DWMAC4 TSN) + JouleDB v0.36.0 (35-format CAS, 1.52s TPC-H SF=10, 20.9k TPS, 116 MCP) + Commons Scholar v86 (69 MCP, 13 v0.60.0 SDKs) + 19 Labs (/tutorials/)',
    ],
  },
  {
    kind: '03 · Visual & Audio Explainers',
    title: 'Research TV & Research Radio',
    url: 'https://research.openie.dev/tv/?channel=avalanche',
    accent: 'indigo',
    scope: '40 TV Studies · 200 Films · 26 Radio Eps',
    subtitle: '40 studies (200 films: 160 4-horizon HD + 40 vertical), 40 [G0–G12] source sheets, and 26 multi-voice audio broadcasts',
    description:
      'Watch telescoping 15s / 45s / 90s / 3m + 9:16 vertical visual explainers across 40 Research TV studies (200 plain-language films, 29+ voiced / 50 captioned languages, 46 Braille HTML transcripts, @ a9de8d8 media J/min shunts) or listen to 26 structured Research Radio broadcasts—backed by 20 standalone Apache-2.0 Replication Kits.',
    highlights: [
      'Research TV (/tv/?channel=avalanche): 40 studies (200 films: 160 4-horizon HD + 40 9:16 vertical, 40 [G0–G12] source sheets)',
      'Research Radio (/radio/?desk=avalanche): 26 multi-voice broadcasts covering 46,918-MOSFET Sky130 SPICE, 5-vendor quorum, Horizon H65, UCB v1.2.0 N=64 MDL proof & LUT6 codons',
      '20 Standalone Apache-2.0 Replication Kits (/replication/) + 19 Interactive 60fps Labs (/tutorials/) + Planetary Media Blueprint v1.0 (/blueprint/)',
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
    summary: 'Full-text research monographs (31 9-language flagship studies · 248 translations + 40 [G0–G12] source sheets), Chronicle #66, Priority-9 FormJEPA Fabric Schedules (Thor TI INA238 12.23 J measured_j: 5.83× faster & 5.71× lower measured_j vs LLM mutex/channel, 1.15× vs hand-tuned), UCB v1.2.0 (@ 478b769: 17 #![no_std] crates, 286 grammars, zero-axiom Lean OpenIE.BasisOptimality N=64 MDL proof + Kani, sub-16 ms LSP, Proposition E4 3/384 = 0.78%, 400/400 cleanroom/spec v1), Liquid Silicon Phases 1–9 (46,918-MOSFET SkyWater 130nm SPICE at 43 pJ/vec, 5-vendor BFT quorum), Horizon H65 (43-PD seL4, 115/189 WaiosProofs Lean theorems), JouleDB v0.36.0 (116 MCP), Commons Scholar v86 (69 MCP, 13 v0.60.0 SDKs), 19 labs, 200 TV films, 26 Radio broadcasts, and 20 Apache-2.0 Kits.',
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
