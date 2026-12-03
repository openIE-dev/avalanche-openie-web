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
      'MathGround v85.0.0 (524 MCP tools + 8-tool --core, 1,080 pillars across 368 waves & 84 gates, 585 6-kernel Lean 4.36.0 proofs) + 201 WaiosProofs Lean theorems (Horizon H66) + zero-axiom OpenIE.BasisOptimality (17,920-bit N=64 MDL optimum)',
      'HTML + archival PDF + LaTeX source twins across 38 primary study routes (37 studies + Constellation, 353 full-text / 518 localized editions across 15 languages) & 70 Chronicle entries',
    ],
  },
  {
    kind: '02 · Interactive Labs & Observatories',
    title: 'UCB v2.3.0, Studies #36–#38, Horizon H66 & 25 Labs',
    url: 'https://cleanroom.openie.dev/workbench/',
    accent: 'amber',
    scope: 'UCB v2.3.0 · 366+6 Grammars · 25 Labs',
    subtitle: 'UCB v2.3.0 (@ 3514d91 · 27 crates & 366+6 grammars), Studies #36–#38, Horizon H66, Cleanroom /physical/ & 25 labs',
    description:
      'Step into Universal Coding Basis v2.3.0 (@ 3514d91: 27 #[forbid(unsafe_code)] crates, 366 measured grammars with 0 SemanticGenerator residuals + ucb-treesitter 6 C tree-sitter 0.26 CST grammars / 690 concrete named productions / 411 census grammars, ucb-liquid v2.3 @sense 7-carrier channels 32/32 vs 0/32 1D word baseline & 8/8 ERN veto, ucb-silicon::raid 10/10 zero-bit Liquid Silicon targets), Study #36 Liquid Language (/papers/liquid-language/: partition-invariant 5-axis Λ*(T,ε,O), 37/37 DOI witnesses, 64 B LIQB1, dual-rail NCL TH22), Study #37 Sensory/BCI Intent (/papers/sensory-channel-collapse-bci-intent/: 7×4 biophysical atlas, 86.3% capacity loss audit, 120/120 LIQB1 trials), Study #38 Computational RAID (/papers/computational-raid-liquid-silicon/: ARM64/Zen 5/x86_64 BFT quorums, LCC K=4/N=8 & Freivalds Fp61), keeping Three Distinct Objects explicit (census v1 131 retired as headline ⊥ 64 N64 BondWord(u32) IR generators ⊥ candidate L*_φ still refining), Horizon H66 (@ 5b0bbc2: 44-PD seL4 EpochMux & 201 WaiosProofs), JouleDB v0.42.0 (140 MCP, 83 CAS, DynamicPGM 736.34×, JMDL 10,045.9×, 270.4 ms SF=1 & 1.21× SF=10 TPC-H), Commons Scholar v96 (80 MCP, /liquid), MathGround v85.0.0 (524 MCP, 585 Lean proofs), Wateringhole v0.94.0 (233 tools), Ferrum v70.0.0 (572 MCP), waibrowser v64.0.0, PSCI Wave 12, post-binary v1.8.0, and 25 guided browser labs.',
    highlights: [
      'Universal Coding Basis v2.3.0 (@ 3514d91, github.com/openIE-dev/universal-coding-basis) & Studies #36–#38: 27 #[forbid(unsafe_code)] crates, 366+6 grammars (0 residuals), 64 B LIQB1 & NCL TH22, 7×4 Sensory/BCI (86.3% loss audit), 10/10 Liquid Silicon RAID, and Three Distinct Objects explicit',
      'Horizon H66 (@ 5b0bbc2: 44-PD seL4 EpochMux, 64-slot VirtIO TX reclaim, 7-board parity, 5-cipher CryptoProfile, 201 WaiosProofs) + Study #33 & Cleanroom /physical/ (28.98 nJ LUT & flowRS EU 2023/1230 Gate)',
      'JouleDB v0.42.0 (140 MCP, 83-format CAS, DynamicPGM 736.34×, JMDL 10,045.9×, 270.4 ms SF=1 & 1.21× SF=10 TPC-H) + Commons Scholar v96 (80 MCP, /liquid) + MathGround v85.0.0 (524 MCP, 585 Lean proofs) + Wateringhole v0.94.0 (233 tools) + 25 Labs (/tutorials/)',
    ],
  },
  {
    kind: '03 · Visual & Audio Explainers',
    title: 'Research TV & Research Radio',
    url: 'https://research.openie.dev/tv/?channel=avalanche',
    accent: 'indigo',
    scope: '41 TV Sets · 205 Films · 31 Radio Eps',
    subtitle: '41 study sets (205 films), 41 [G0–G12] source sheets, and 31 multi-voice audio broadcasts',
    description:
      'Watch telescoping 15s / 45s / 90s / 3m + 9:16 vertical visual explainers across 41 Research TV study sets (205 plain-language films) or listen to 31 structured Research Radio broadcasts—backed by 27 standalone Apache-2.0 Replication Kits.',
    highlights: [
      'Research TV (/tv/?channel=avalanche): 41 study sets (205 films, 41 [G0–G12] source sheets)',
      'Research Radio (/radio/?desk=avalanche): 31 multi-voice broadcasts covering Studies #36–#38 (ep30..ep31), UCB v2.3.0, Horizon H66, JouleDB v0.42.0 & MathGround v85 (524 MCP)',
      '27 Standalone Apache-2.0 Replication Kits (/replication/) + 25 Interactive 60fps Labs (/tutorials/) + Planetary Media Blueprint v1.0 (/blueprint/)',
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
    summary: 'Full-text research monographs (38 primary study routes: 37 studies + Constellation · 15-language corpus 353 full-text / 518 localized editions + 41 [G0–G12] source sheets), Chronicle #70, UCB v2.3.0 (@ 3514d91: 27 #[forbid(unsafe_code)] crates, 366+6 grammars with 0 residuals & 10/10 Liquid Silicon targets), Studies #36–#38 (/papers/liquid-language/, /papers/sensory-channel-collapse-bci-intent/, /papers/computational-raid-liquid-silicon/; Three Distinct Objects explicit), Horizon H66 (@ 5b0bbc2: 44-PD seL4 EpochMux & 201 WaiosProofs), Study #33 & Cleanroom /physical/, JouleDB v0.42.0 (140 MCP, 83 CAS, DynamicPGM 736.34×, JMDL 10,045.9×, 270.4 ms SF=1 & 1.21× SF=10 TPC-H), Commons Scholar v96 (80 MCP, /liquid), MathGround v85.0.0 (524 MCP, 585 Lean proofs), Wateringhole v0.94.0 (233 tools), Ferrum v70.0.0 (572 MCP), waibrowser v64.0.0, PSCI Wave 12, post-binary v1.8.0, 25 labs, 205 TV films, 31 Radio broadcasts, and 27 Apache-2.0 Kits.',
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
