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
      '202 Six-Kernel Lean 4.36.0 proofs (lut-adapt v3.7) + 5,393 RCE theorem constants across 6 checkers (0 sorry / 0 failures)',
      'HTML + archival PDF + LaTeX source twins across 32 studies & 61 Chronicle essays',
    ],
  },
  {
    kind: '02 · Interactive Labs & Observatories',
    title: 'Governance Spine, Day-2 & Living Labs',
    url: 'https://cleanroom.openie.dev/workbench/',
    accent: 'amber',
    scope: 'RCEdit 0.5.0 · CI/HIL · Day-2 · 14 Labs',
    subtitle: 'Cleanroom & RCEdit 0.5.0 Governance Spine (CI, Repo ROI, HIL OTA), Day-2 Maintenance Universe, 3-Axis Constellation & 14 labs',
    description:
      'Step into Cleanroom & RCEdit Studio 0.5.0 across both the outer Software & Physical-AI Lifecycle Governance Spine (rceforge::ci_ingestor_hil, rcecli ci-gate | repo-ingest | hil-ota, /api/studio/ci-fleet/*, MCP ?power=ci|hil, rcedit-plugins/github-action/ & gitlab/) and the Day-2 Maintenance Universe (rceforge::maintenance_universe, rcecli maintain [audit|strangler|cve|heal], /api/studio/maintain/*, MCP ?power=maintenance)—alongside the 3-Axis Computation Manifold (855/855 GitHub Linguist closure, 270 measured grammars, 52 AI-native languages) and 14 guided browser labs.',
    highlights: [
      'Software & Physical-AI Lifecycle Governance Spine (0.5.0): cleanroom.openie.dev/how/#governance-infographic & cleanroom.openie.dev/workbench/ — (1) Zero-Config 5-Gate CI / PR Gatekeeper + OASIS SARIF 2.1.0, GitLab Code Quality & 0-Byte De Bruijn rename skip, (2) 855-language Real-Repo Ingestor & 100-PR Crystallization ROI (>94% token & 30.4 µJ INA3221 savings), (3) Physical-AI HIL Fleet OTA Certifier (Rust + MISRA-style C + ARM64/RISC-V ELF64/Wasm32 + Lore FastCDC capsules, 1,000-tick contact twin, ISO/TS 15066, Rate-Monotonic WCET 0 missed deadlines & EU 2023/1230 technical files with honest open-edge declarations)',
      'Day-2 Maintenance Automation Universe (0.5.0): cleanroom.openie.dev/how/#maintenance-infographic & cleanroom.openie.dev/workbench/ — (1) Strangler-Fig COBOL/PL/SQL/C89/Python → 855 languages (100% Shadow-Canary parity + SHA-256 Cutover Certificates), (2) 0-bump DbspGraph CVE Surgeon (~75–85% noise cut + OpenVEX v0.2 / CycloneDX 1.6 / SLSA v1.0), (3) Zeller ddmin B0..B5 LatticeCell Self-Healer & 855-language Negative-Space/G0 Fleet Vaccines, (4) De Bruijn polyglot clone collapse (SQL ↔ Python ↔ TS ↔ Rust) & 30.4 µJ INA3221 FinOps ROI',
      '3-Axis Living Constellation (/constellation/) & 14 Guided Labs (/tutorials/): Constellation = Form across 855/855 active Linguist closure, 270 measured grammars, 52 AI-native languages, Iterate (CTrees) + Allocate (Haynes escape coeffects), 3 Perimeter Constructs (Unknown, Intent, Complexity-Status · Landauer/PRL-2026 & QMA), plus /living/compiled-agency/ (@ 6a22dee)',
    ],
  },
  {
    kind: '03 · Visual & Audio Explainers',
    title: 'Research TV & Research Radio',
    url: 'https://research.openie.dev/tv/?channel=avalanche',
    accent: 'indigo',
    scope: '32 TV Studies · 160 Films · 20 Radio Eps',
    subtitle: '32 studies (160 films: 128 4-horizon HD + 32 vertical), 32 [G0–G12] source sheets, and 20 multi-voice audio broadcasts',
    description:
      'Watch telescoping 15s / 45s / 90s / 3m + 9:16 vertical visual explainers across 32 Research TV studies (160 plain-language films, 29+ voiced / 50 captioned languages, 46 Braille HTML transcripts, @ a9de8d8 media J/min shunts) or listen to 20 structured Research Radio broadcasts—backed by 10 standalone Apache-2.0 Replication Kits (5,175/5,175 CHECKSUMS.sha256).',
    highlights: [
      'Research TV (/tv/?channel=avalanche): 32 studies (160 films: 128 4-horizon HD + 32 9:16 vertical, 32 [G0–G12] source sheets)',
      'Research Radio (/radio/?desk=avalanche): 20 multi-voice broadcasts covering Software Automation Pipelines, FormJEPA, Compiled Agency & LUT6 codons',
      '10 Standalone Apache-2.0 Replication Kits (/replication/): 5,175/5,175 verified CHECKSUMS.sha256 + Planetary Media Blueprint v1.0 (/blueprint/)',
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
    summary: 'Full-text research monographs (?depth=plain guides + 32 [G0–G12] source sheets), Cleanroom & RCEdit Studio 0.5.0 Lifecycle Governance Spine (cleanroom.openie.dev/how/#governance-infographic & /workbench/: 5-Gate PR SARIF 2.1.0 & 0-Byte De Bruijn rename skip, 855-language Real-Repo 100-PR ROI, Physical-AI HIL Fleet OTA ISO/TS 15066 & EU 2023/1230) + Day-2 Maintenance Universe (#maintenance-infographic: Strangler-Fig cutovers, 0-bump CVE Surgeon, ddmin 855-language Fleet Vaccines, polyglot clone collapse), 3-Axis Living Constellation (/constellation/: 855/855 Linguist closure, 270 measured grammars, 52 AI-native languages), Automation Pipelines (/automation-pipelines/), Lean 4.36.0 proof audits, 14 labs, 32 TV studies (160 films), 20 Radio broadcasts, and 10 Apache-2.0 Kits.',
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
