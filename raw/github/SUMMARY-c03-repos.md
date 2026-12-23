# SUMMARY: 4 community SAP-C03 repos (cloned 2026-12-23)

Per-repo detail: `<owner>__<repo>.inventory.md` next to this file. All 4 repos existed and cloned (`--depth 1`, .git kept, nothing executed). `gh` CLI was not installed; stars/license came from the GitHub REST API. Official guide checked: SAP-C03 passing score = **750**, 75 questions (65 scored), 180 min, domains 25/25/15/15/20.

## Comparison

| | sudu1994/sap-c03-study-notes | danieljzhang/SAP-C03-Notes | savemycert/sap-c03-study-guide | emmanuelcorelscreatives/sap-c03-architecture-study-companion |
|---|---|---|---|---|
| Commit (date) | 5986e76 (2026-12-02) | 1d8230d (2026-10-29) | c0eda72 (2026-12-12) | d6e76c1 (2026-11-25) |
| Stars | 1 | 0 | 0 | 0 |
| License | **none** (all rights reserved) | **MIT** | **CC BY 4.0** (credit SaveMyCert) | **none** |
| Size (md) | 46.7k words / 3,904 lines | 2.7k words (prompts only) | 15.1k words / 1,031 lines | 2.4k words / 195 lines |
| Style / depth | Explanatory textbook + decision tables + traps; deepest | Empty scaffold; 16 LLM prompt templates | Syllabus checklist + 2 "Must know" bullets per topic; plus deep worked questions | Conceptual decision-method prose, almost no facts |
| D1 | Deep (1.1-1.5, 15.7k words) | none (folder declared, absent) | Checklist + 5 Qs | Thin, cross-cutting |
| D2 | Deep (7.9k) | none | Checklist + 5 Qs | Thin (policy layers, KMS) |
| D3 | Deep (5.1k) | none | Checklist + 3 Qs | Thin |
| D4 | Deep (4.8k) | none | Checklist + 3 Qs | Thin |
| D5 | Deep (5.2k) | none | Checklist + 4 Qs | Thin |
| Practice questions | 0 | 0 | **20** (19 single, 1 multi; full per-option explanations; original) | 0 |
| Claimed basis | Official exam guide + in-scope service list | AWS docs + Amazon Q Developer drafts (claimed) | Official exam guide; SaveMyCert content library | "Preserved course context" + AWS doc links |
| Dump signs | none | none | none | none |
| Known errors | passing score 720 (should be 750); a few items to verify | passing score 720 (should be 750) | none found | none (no facts) |
| Usable as source? | **Yes for reference/fact-check only (no license: do not copy prose)** | **No** (no content) | **Yes** (CC BY 4.0, with attribution); best for questions and syllabus | **No/marginal** (unlicensed, low value) |

## Topics covered by ALL repos (that have content: sudu, savemycert, emmanuel; danieljzhang only lists planned topics)
- Five-domain C03 structure with 25/25/15/15/20 weights and the official exam-guide URL.
- Generative AI on AWS at least at concept level: Bedrock knowledge bases/RAG, Guardrails (emmanuel concept only; danieljzhang planned).
- Idempotency / delivery guarantees / ordering as an architecture-reasoning theme (sudu, savemycert, emmanuel).
- RPO/RTO-driven DR choice and backup immutability (Vault Lock/Backup) (sudu, savemycert, emmanuel).
- Multi-account access evaluation and KMS key policy interplay (sudu, savemycert, emmanuel).
- Savings Plans / cost-allocation tags, CloudFormation change sets / drift (all three with content).

## Topics covered by only ONE repo
- **sudu only (not in savemycert README/questions or emmanuel):** Declarative policies, Audit Manager, Verified Permissions, Macie, Wavelength, OpenSearch, Redshift/MSK/Kinesis analytics depth, Global Accelerator vs Route 53 failover detail, Aurora/DynamoDB deep design, glossary of abbreviations, architecture-basics primer, cheat-sheet "keyword -> answer" decoder, silo/pool/bridge tenancy, saga/strangler fig/anti-corruption layer, mainframe/.NET modernization via AWS Transform, multi-cluster container DR, FIS/chaos engineering detail (18 mentions vs 1), Clean Rooms (5 vs 1), Resilience Hub (7 vs 3).
- **savemycert only:** 20 worked exam-style questions with option-by-option explanations; "Must know" fact lines with CodePipeline V2 execution modes, Organizations backup-policy inheritance operators, CDK logical-ID/overrideLogicalId pitfalls, Transaction Search / X-Ray-to-OTel maintenance-mode note (sudu mentions X-Ray less), Fn::ForEach language extension.
- **emmanuel only:** 45-minute paper decision-record study workflow; "four paths" (identity/network/data/control) framing; TGW appliance-mode return-path reasoning (not in the others in this form).
- **danieljzhang only:** reusable LLM prompt templates (prompts.md) and the planned topic list; nothing delivered.

## Notable issues
- **License:** only danieljzhang (MIT, empty) and savemycert (CC BY 4.0) are reusable. The two with the most notes/ideas for study use, sudu1994 (best content) and emmanuel, have **no license = all rights reserved**: use as read-only references, write new material from AWS docs. 
- **Passing score discrepancy:** sudu1994 and danieljzhang say 720; official guide and savemycert say 750. Use 750.
- **sudu1994 formatting:** whole corpus is "bionic reading" `<b>` markup; strip before processing. (A stripped copy exists only in the agent scratchpad, not in the repo.)
- **danieljzhang** README advertises Domain-1..5 folders and Cheatsheets that do not exist in the repo.
- **savemycert** content is a funnel to a commercial site; lesson bodies are off-repo. Its skill text copies the official guide.
- **emmanuel** repo contains a duplicate zip (not extracted).
- Housekeeping: other directories now present in raw/github (`Ernyoke__...`, `Kotori0201__SAP`, `adavoudi__aws-sap`, `ivpaul__aws-sap`) were not created by this task; `ivpaul__aws-sap` has a broken git state (git log fails).

## Suggested use for the new study-doc set
1. Use savemycert questions (with attribution) as style/format models and as a topic-gap checklist; write new questions independently.
2. Use sudu1994 as a topic-coverage and fact-check cross-reference only; re-derive content from AWS docs. Correct its 720 and flagged items.
3. Ignore danieljzhang and emmanuel except the study-workflow idea.
