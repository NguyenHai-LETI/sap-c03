# Inventory: emmanuelcorelscreatives/sap-c03-architecture-study-companion

| Field | Value |
|---|---|
| URL | https://github.com/emmanuelcorelscreatives/sap-c03-architecture-study-companion |
| Local path | raw/github/emmanuelcorelscreatives__sap-c03-architecture-study-companion/ (shallow clone, .git kept) |
| Commit | `d6e76c1fe282067bcd6a4292fef62557216b6da1`, 2026-11-25T07:27:25Z |
| Repo created / last push | 2026-11-25 / 2026-11-25 |
| Stars / forks | 0 / 0 (GitHub REST API; `gh` CLI not installed) |
| LICENSE | **NONE** (no LICENSE file; API reports no license) - all rights reserved |
| Language | English |
| Size | 4 md files + 1 zip, 195 lines md, ~2.4k words (~28 KB incl. zip) |

## Claimed source / basis
README: "Independent learner companion ... This is not a question bank, answer key, copied architecture manual or reproduction of an AWS assessment ... independently authored and not affiliated with or endorsed by AWS." OFFICIAL-REFERENCES: "Original-publisher links selected from preserved course context ... live availability was not rechecked for this offline companion." No dump signs. Appears AI-generated from a course context ("preserved course references").
- Includes `SAP-C03-Architecture-Learner-Companion-v1.zip` (8.7 KB): listed with `unzip -l` only, contains the same 4 .md files (duplicates). Not extracted/executed.

## File tree (markdown) - lines / words
| File | Lines | Words |
|---|---|---|
| DECISION-REVIEW.md | 101 | 1,371 |
| STUDY-WORKFLOW.md | 53 | 511 |
| OFFICIAL-REFERENCES.md | 32 | 320 |
| README.md | 9 | 160 |
| **Total** | **195** | **2,362** |

## Content map
Not organised by domain folders; 8 cross-cutting "decision" sections in DECISION-REVIEW: (1) identity/network/data/control paths + hybrid centralized inspection (TGW appliance mode) -> D1/D2; (2) multi-account access by policy layer (trust, SCP, boundaries, KMS key authorization) -> D2; (3) data behaviour (consistency, idempotency, ordering, replication) -> D1/D4; (4) measurable resilience RPO/RTO, DR evidence -> D4; (5) migration as sequence (DMS) -> D4; (6) cost from measured baseline (Savings Plans, tagging) -> D3; (7) AI architectures (retrieval authz, guardrails, tool authorization, evaluation) -> D1/D2; (8) change intent vs completed change (change sets, drift, StackSets readback, rollback) -> D5. STUDY-WORKFLOW: 45-minute paper exercise, 5 "review lenses" that map to D1-D5, decision-record template. OFFICIAL-REFERENCES: ~20 AWS doc links (IAM eval logic, KMS, TGW, Aurora endpoints, S3 replication, Backup Vault Lock/restore testing, DMS, Savings Plans, CFN change sets, Bedrock KB/guardrails/evaluation/action groups).

## Practice questions
None, by design (study-method companion).

## Quality notes
- Depth: reasoning-method / "think like an architect" prose; almost no service facts, limits or numbers; deliberately avoids quoting facts ("verify current regional pricing"). Good as a mindset/checklist, not as a knowledge source.
- Spot checks: statements are generic and correct (e.g. SCP is not a grant; replica is not a backup; change set is a preview). No numeric facts to be wrong. Passing score not stated.
- Red flags: no named versions/limits; references reference "preserved course context" (provenance unclear); no license.

## C03-specific coverage
Very thin: Bedrock knowledge bases/guardrails/evaluation/action groups (as concepts and links only). No AgentCore, Resilience Hub, FIS, Clean Rooms, VPC Lattice, Iceberg/Lake Formation, PQC, durable functions.

## Verdict
Low value as a source and **unlicensed**. Only the 5-lens/decision-record workflow idea is potentially useful (and ideas are not copyrightable; do not copy the text).
