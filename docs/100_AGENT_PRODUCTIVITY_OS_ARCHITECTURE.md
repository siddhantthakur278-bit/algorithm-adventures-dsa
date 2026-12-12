# Hierarchical 100-Agent Personal Productivity OS (20 Domain Pods × 5 Agents)

**Ground-Truth Reference Architecture & Implementation Spec for `ada_hub`**  
*Implemented interactively inside `src/components/agentos/AgentOSHub.tsx` and `src/data/agentOSData.ts`.*

---

## 1. System Overview & Hierarchical Architecture Diagram

This system operates as a **20-Pod × 5-Agent (100 total agents)** hierarchical AI Productivity OS tailored for a Computer Science student & software engineer using **`ada_hub`**. Each **Lead Agent (`Pod 1`..`Pod 20`)** acts as a bounded **Pod Manager** coordinating **4 headless silent Helper Sub-Agents (`xa`–`xd`)**. Over **75% of all 80 helper workers execute deterministically (Tier A/B)** with **$0 frontier token cost**.

```mermaid
flowchart TB
    User["CS Student / Dev (ada_hub + Notion + Google Meet)"]

    subgraph GW["Ingress, Delta Gate & Budget Control"]
        Delta["SHA-256 Delta Gate (<5ms unchanged drop)"]
        RedisBud["Pod 19 Redis Token Circuit Breaker (75% Warn / 80% Downgrade / 90% Throttle)"]
        HITL["HITL Approval Queue (Notion DB_HITL_Action_Queue + ada_hub)"]
    end

    subgraph Bus["Cross-Pod Memory & Event Fabric"]
        Streams["Redis Streams Event Bus (7 Typed Global Events)"]
        PG["PostgreSQL + pgvector (FSRS-5, Relational State, Cosine >0.88 Dedupe)"]
        Otel["OpenTelemetry + Langfuse Observability & DLQ"]
    end

    subgraph Pods["20 Domain Pods (20 Speaking Leads + 80 Silent Helpers)"]
        T1["Tier 1 Core Orchestration: Pods 6, 7, 20 (15 Agents)"]
        T2["Tier 2 Daily & Academics: Pods 1, 2, 8, 9, 18 (25 Agents)"]
        T3["Tier 3 Eng, CP & Research: Pods 3, 4, 14, 15, 16 (25 Agents)"]
        T4["Tier 4 Career & Brand: Pods 5, 12, 13 (15 Agents)"]
        T5["Tier 5 Personal Ops, Sec & Cloud: Pods 10, 11, 17, 19 (20 Agents)"]
    end

    subgraph Voice["Low-Latency Google Meet Pipeline"]
        PreTTS["Pre-Synthesized Opus Audio Cache (T-5m)"]
        Bot["Meet Host Bot (Recall.ai / LiveKit WebRTC + Silero VAD Barge-In <300ms)"]
    end

    User <--> Bot
    User <--> HITL
    Delta --> Pods
    Pods <--> Streams
    Pods <--> PG
    Pods --> Otel
    Pods --> PreTTS --> Bot
    Pods --> HITL
    RedisBud --> Pods
```

---

## 2. Hybrid Compute Classification Matrix (All 100 Agents)

| Tier Class | Distribution Across 80 Helpers | Execution Profile |
| --- | --- | --- |
| **Tier A: Deterministic Code / Regex / SQL / Math** | **54 Helpers (67.5%)** | Python/TS workers, AST/regex, `ipaddress`, FSRS-5 math, SQL rollups, Redis Lua, GitHub webhooks (`$0` LLM cost) |
| **Tier B: Small / Fast Model or Embeddings** | **18 Helpers (22.5%)** | `text-embedding-3-small`, `GPT-4o-mini` / `Claude Haiku` / `Gemini Flash`, Deepgram STT (`90%` combined non-frontier helpers!) |
| **Tier C: Frontier Reasoning LLM** | **8 Helpers (10.0%)** + Selective Leads | Complex synthesis, architectural diffing, mock interview grading, executive retrospectives (with Prompt Caching) |

### Full 20-Pod × 5-Agent Classification Summary
- **Tier 1 (Pods 6, 7, 20):** Leads (`6: C`, `7: B`, `20: C`) | Helpers: `6a(A), 6b(A), 6c(C), 6d(A+fallback C)`, `7a(A), 7b(A), 7c(A), 7d(B)`, `20a(A), 20b(A+cond C), 20c(C), 20d(A)`
- **Tier 2 (Pods 1, 2, 8, 9, 18):** Leads (`1: B`, `2: B`, `8: B`, `9: B`, `18: B`) | Helpers: `1a(A), 1b(B), 1c(B), 1d(A)`, `2a(A), 2b(A), 2c(A), 2d(B)`, `8a(A), 8b(A), 8c(A), 8d(A)`, `9a(B), 9b(B), 9c(A), 9d(B)`, `18a(A), 18b(B), 18c(A), 18d(A)`
- **Tier 3 (Pods 3, 4, 14, 15, 16):** Leads (`3: C`, `4: B`, `14: C`, `15: B`, `16: B`) | Helpers: `3a(A), 3b(B), 3c(C), 3d(A)`, `4a(A), 4b(A), 4c(A), 4d(B)`, `14a(A), 14b(A), 14c(A), 14d(C gated)`, `15a(A), 15b(B), 15c(B), 15d(B)`, `16a(A), 16b(A), 16c(C), 16d(A)`
- **Tier 4 (Pods 5, 12, 13):** Leads (`5: B`, `12: C`, `13: C`) | Helpers: `5a(A), 5b(A), 5c(B), 5d(A)`, `12a(A), 12b(A), 12c(C), 12d(C)`, `13a(B), 13b(B), 13c(C), 13d(C)`
- **Tier 5 (Pods 10, 11, 17, 19):** Leads (`10: B`, `11: B`, `17: B`, `19: A`) | Helpers: `10a(A), 10b(A), 10c(A), 10d(A)`, `11a(A), 11b(A), 11c(A), 11d(A)`, `17a(A), 17b(A), 17c(B), 17d(A)`, `19a(A), 19b(A), 19c(A), 19d(A)`

*(All 80 helpers and 20 leads are queryable interactively in `AgentOSHub.tsx` under the **20 Pods / 100 Agents** tab.)*

---

## 3. Pod Execution & Bounded Fan-Out / Fan-In Protocol

1. **Dispatch Pattern:** Each Lead invokes all 4 helpers via `asyncio.gather(..., return_exceptions=True)` bounded by per-helper strict SLA timeouts (`100ms–8000ms`).
2. **Partial Failure Resilience (3-of-4 Degradation):** If Helper `c` or `d` times out, the Lead degrades cleanly using the latest cached Postgres snapshot marked `stale=true` while reporting degradation metrics to Pod 6b/6d.
3. **Strict Pydantic Output Contract:**

```python
class HelperOutput(BaseModel):
    agent_id: str
    pod_id: int
    status: Literal["ok", "cached_fallback", "error"]
    delta_sha256: str
    compute_tier: Literal["Tier A", "Tier B", "Tier C"]
    latency_ms: int
    payload: dict[str, Any]
    emitted_events: list[str] = []
```

---

## 4. Low-Latency Google Meet Voice & Bot Pipeline

* **Why Official Google Meet REST APIs Aren't Enough:** Google Meet's official REST/Media API focuses on conference metadata and recordings/transcripts rather than injecting real-time multi-voice arbitrary TTS audio streams per bot turn.
* **Recommended Stack:**
  1. **Production Fast Track:** **Recall.ai** or **LiveKit WebRTC Agents + Self-Hosted Playwright Media Bridge** joining a dedicated private Meet room with an explicit bot badge.
  2. **Pre-Synthesis Cache (`T - 5 min`):** Pod 7c locks the ~150 wpm script at `07:55 AM`, compresses verbose updates to stay under the **8-minute cap**, and pre-synthesizes opening agent segments into buffered **Opus (`48kHz`) audio frames** -> **`<300ms` handoff latency**.
  3. **Barge-In Interrupts:** Local **Silero VAD** listens continuously on incoming student WebRTC audio; speech detection flushes the active outbound Opus buffer in `<90ms`, calls `Deepgram Nova-2` STT, and routes `"Skip to Pod 4"` to Pod 7 Lead immediately.

---

## 5. Anti-Fatigue Scheduling Plan & Session Timetable

* **Daily Calls Capped at 2 Concise Briefings + 1 Short 5-min Drill:**
  * `05:30–07:45`: Silent background SHA-256 delta polling across Pods `1, 2, 4, 5, 8, 9, 10, 14, 17, 19`.
  * `08:00–08:08` (**Max 8m**): Morning Launch Call (`Pod 7 -> 6, 8, 1, 2, 5, 11`).
  * `08:15–08:20` (**5m**): Pod 9 FSRS-5 Socratic verbal quiz synced with `ada_hub` mastered tracks.
  * `12:30–18:00`: Deep Work Quiet Hours (Local Pod 2 OS timers only; interruptions restricted to `SECRET_LEAKED`, `ATTENDANCE_LOW`, or urgent `INTERVIEW_DETECTED`).
  * `20:30–20:36` (**Max 6m**): Evening Engineering & CP Call (`Pod 7 -> 4, 14`, plus 3x/Week rotation for `3, 15, 18` -> closes with `11`).
  * `Sunday 19:00–19:10` (**10m**): Weekly Executive Review (`Pod 20` Monte Carlo OKRs + `10, 12, 13, 17, 19`).

---

## 6. Integration & Auth Matrix
Complete API types, OAuth scopes, rate limits, caching strategies, and compliance classifications are stored in `INTEGRATION_MATRIX` in `src/data/agentOSData.ts`. Key compliance highlights:
* All Google APIs use incremental history/sync tokens (`gmail.readonly`, `gmail.compose` HITL, `drive.file`, Calendar OAuth).
* Codeforces API requests are spaced `1 req / 2s` via Redis token bucket over a local SQLite problemset mirror.

---

## 7. Relational Notion Database Schemas
Full primary keys, property types, cross-database relations, and `SHA-256` deduplication keys for `DB_Emails_Deadlines`, `DB_Tasks_Timeblocks`, `DB_Academic_Tracker`, `DB_Opportunities_CRM`, and `DB_HITL_Action_Queue` are defined in `NOTION_SCHEMAS` in `src/data/agentOSData.ts`.

---

## 8. Voice Configuration Table (20 Speaking Leads, 80 Silent Helpers)
All 20 Lead Agents use distinct OpenAI TTS / Google Chirp3-HD / ElevenLabs voice mappings (`Voice A` through `Voice T`) with calibrated pitch (`0.89–1.06`), speed (`0.94–1.12x`), and SSML timing breaks. All 80 Helper Sub-Agents return headless Pydantic JSON only.

---

## 9. Inter-Pod Communication & Shared Memory Protocol
All cross-pod signals (`INTERVIEW_DETECTED`, `BURNOUT_RISK`, `ATTENDANCE_LOW`, `QUOTA_CRITICAL`, `SECRET_LEAKED`, `HACKATHON_ACTIVE`, `EXAM_CRUNCH_MODE`) publish over **Redis Streams** with mandatory `sha256_idempotency_key` checking against Postgres before any downstream write or Notion mutation executes.

---

## 10. Monthly Cost Model & Optimization Breakdown
* **Naive All-Frontier Architecture:** `~$578.00 / month`
* **Optimized Hybrid (`>75% Tier A/B` + Prompt Caching + Opus Cache + Webhook Architecture):** **`~$66.50 / month` (~88% cost reduction)**:
  * Tier A Helpers (`54` workers): **`$0.00/mo`**
  * Tier B Small Models/Embeddings (`18` helpers + selective Leads): **`$8.50/mo`**
  * Tier C Frontier Synthesis (Prompt-Cached + 80% Circuit Breaker): **`$19.00/mo`**
  * TTS Audio (`150 wpm` compressed scripts + silent helpers): **`$9.00/mo`**
  * Meet Bot / WebRTC (`LiveKit` / capped sessions): **`$18.00/mo`**
  * Single VPS (`Hetzner CX32`) + Managed Postgres/Langfuse: **`$12.00/mo`**

---

## 11. Error Handling, Observability & Supervision Rules
* Exponential backoff (`1s -> 4s -> 16s`, max 3 retries) -> Dead-Letter Queue (`dlq:pod_{n}`) on persistent failure.
* OpenTelemetry spans exported to **Langfuse** tracking `pod_id`, `helper_id`, `compute_tier`, `cache_hit`, `token_cost_usd`, and `latency_ms`.
* Pod 6d auto-trips a **Pod Circuit Breaker** after 5 consecutive failures, degrading cleanly to cached Postgres snapshots.

---

## 12. Privacy, Security & Compliance Audit
| Risk Area | Risk Assessment | Compliant Mitigation |
| --- | --- | --- |
| **Academic Portal Password Scraping (Pod 8)** | **ToS Violation & Brittle 2FA Breakage** | Use official LMS API if provided, calendar `.ics`, academic emails (Pod 1), or user-triggered CSV/browser extension export. |
| **LinkedIn Automated Scraping / Auto-DM (Pods 5, 12)** | **Account Ban Risk** | Pull roles from official ATS APIs (Greenhouse/Lever) + RSS; restrict LinkedIn/X to **strict HITL manual copy/click-to-post**. |
| **Netbanking Credentials (Pod 10)** | **High Security / PCI Liability** | Never store banking logins; ingest bank/UPI alert emails scoped cleanly by Pod 1 regex templates. |
| **Public Repo Credentials (Pod 17)** | **Leak Exposure** | Pre-push `gitleaks` Shannon-entropy scan + immediate P0 `SECRET_LEAKED` alert + HITL rotation. |

---

## 13. Swarm Governance & Conflict Resolution Precedence
Strict arbitration priority order when autonomous pods disagree:
1. **`P0`: `SECRET_LEAKED` (Pod 17)** -> Immediate interrupt across all pods; queues HITL key revocation.
2. **`P1`: `ATTENDANCE_LOW` (<75% Guard, Pod 8) & `EXAM_CRUNCH_MODE` (T-5d)** -> Overrides Pod 4 high-volume CP & Pod 16 optional hackathons.
3. **`P2`: `INTERVIEW_DETECTED` (Pod 1 -> Pods 13/12/2)** -> Overrides routine backlog.
4. **`P3`: `HACKATHON_ACTIVE` (`SPRINT_LOCK`, Pod 16)** -> Temporarily suppresses Pod 11 burnout nudges during 24–48h sprint, followed by mandatory Pod 11 recovery blocks.
5. **`P4`: `BURNOUT_RISK` (Cognitive Load >75, Pod 11)** -> Shifts evening deep work to recovery & reduces Meet brief to 4 mins.
6. **`P5`: `QUOTA_CRITICAL` (>80%/90% Spend, Pod 19)** -> Downgrades discovery pods (`3, 15, 18`) cleanly without blocking `P0–P2`.

---

## 14. Phased Implementation Roadmap
* **Phase 1 (15 Agents MVP — Pods 1, 2, 7 + 6 Core):** Gmail delta sync, Notion HITL table, Google Calendar timeblocking, 8-min pre-synthesized morning Meet brief (`<300ms` handoffs).
* **Phase 2 (50 Agents — + Pods 3, 4, 8, 9, 11, 14, 19):** NST 75% Safe-Skip Guard, Codeforces weak-tag upsolving, FSRS-5 daily voice quiz, GitHub webhook CI guardian, Redis 80%/90% budget circuit breaker.
* **Phase 3 (Full 100 Agents — All 20 Pods):** Local TeX resume compiler, Mock Interview Evaluator, `gitleaks` scanner, Sunday Monte Carlo OKR strategist, full Langfuse observability.
