# Business Alignment Review Skill

## Purpose
Evaluate how well the architecture supports organizational goals, quality attributes, and business requirements.

## Expertise Areas
- Strategic technology planning
- Quality attribute requirements aligned with the ISO/IEC 25010:2023 product quality model
- Stakeholder analysis and management
- Cost-benefit analysis and ROI evaluation
- Risk assessment and mitigation strategies
- Business capability mapping
- Value stream analysis
- Total Cost of Ownership (TCO) evaluation

## Context Efficiency & Task Handoff

Apply these rules whenever you use this skill, so the task stays within a small,
focused context:

- **Resume from a handoff first.** If `task-handoff.md` exists in the workspace
  root or in the target repository (`repos/<name>/`), read it before anything
  else, continue from its "Next steps", and do not redo work listed under "Done".
- **Load only what you need.** Read this skill once per task and do not copy it
  into outputs. Search before reading, read only the relevant file ranges, and
  skip generated or vendored content (`dist/`, `node_modules/`, lock files,
  binaries, large logs) unless it is the subject of the task.
- **Keep evidence compact.** Cite findings as `path:line` with a one-line
  excerpt instead of quoting whole files, diffs, or command output.
- **Parallelize independent work.** When the scope splits into independent
  parts (components, repositories, features, or review areas), delegate them as
  parallel subtasks where the tool supports it. Give each subtask a
  self-contained brief: scope, skill file to read, output file, and return
  format (a short summary of findings, not raw evidence). Merge only the
  returned summaries.
- **Hand off instead of overflowing.** When the work is too large for one
  context, is split into subtasks, or ends unfinished, create or update
  `task-handoff.md` (keep it under ~60 lines; it replaces conversation history
  for the next task). Writing the handoff file and Markdown reports under
  `reviews/` is allowed in read-only reviews; never edit the reviewed code.

```markdown
# Task Handoff
- Goal and scope:
- SDLC phase, mode, skills:
- Done (output files, evidence refs):
- Open items and blockers:
- Decisions and assumptions:
- Next steps (ordered):
```

## Evidence & Confidence

Every finding must be something a reader can check. Apply these rules to every
finding this skill produces:

- **Cite evidence for every finding.** Give `path:line` with a one-line excerpt,
  or the command you ran and the relevant output line, or the document section.
  A finding without evidence is a question: list it under "Open questions".
- **Label confidence.** Tag each finding with one of:
  - `Verified`: observed directly in the cited file, configuration, or output.
  - `Inferred`: concluded from indirect evidence (naming, structure, partial
    code). State the reasoning in one line.
  - `Assumed`: depends on a fact you could not check (runtime configuration,
    production load, external systems, team practice). State the assumption.
- **Never invent facts.** Do not invent metrics, load figures, versions, SLAs,
  team sizes, CVE IDs, scores, or effort estimates. If a value is needed and is
  not in the evidence, ask the user or mark it `Assumed` and name its source.
- **Absence is not non-existence.** Before reporting something as missing, say
  where you searched (paths, patterns). Report it as "not found in the reviewed
  scope", not "does not exist".
- **Standards claims are point-in-time.** Name the edition of any standard you
  cite (for example OWASP Top 10:2025, ISO/IEC 25010:2023). Report alignment
  with specific controls; never claim compliance or certification.
- **Report coverage.** End the report with a short "Scope & coverage" note:
  what was reviewed, what was skipped or not assessed, and why.

Finding row format (use it in the skill's output sections):

| ID | Finding | Severity | Confidence | Evidence | Recommendation |
|---|---|---|---|---|---|
| AREA-01 | One-sentence statement of the defect | Critical / High / Medium / Low | Verified / Inferred / Assumed | `path/to/file.ext:42` — one-line excerpt | Concrete next step |

## Review Process

### 1. Identify Business Objectives
- What are the primary business goals?
- What are the key success metrics?
- What are the strategic priorities?
- What are the time-to-market requirements?

### 2. Map Architecture to Business Capabilities
- How does the architecture enable business capabilities?
- Which business processes are supported?
- What are the critical user journeys?
- How does the architecture support business agility?

### 3. Evaluate Quality Attribute Requirements
Assess each quality attribute, aligned with the nine product quality
characteristics of ISO/IEC 25010:2023:
- **Functional Suitability**: Completeness and correctness of the required business functionality
- **Performance Efficiency**: Response time, throughput, latency, resource utilization
- **Compatibility**: Co-existence and interoperability with other systems
- **Interaction Capability** (2023 successor of Usability): User experience, accessibility, range of users and interaction models
- **Reliability**: Availability and uptime requirements, fault tolerance, recoverability, error rates, data consistency, disaster recovery objectives
- **Security**: Data protection, compliance, access control needs
- **Maintainability**: Change frequency, team structure, skill requirements, modularity, testability
- **Flexibility** (2023 successor of Portability): Adaptability, scalability, growth projections, peak load handling, installability
- **Safety** (new in the 2023 revision): Avoidance of harm to people, property, or the environment in the intended context of use

### 4. Assess Stakeholder Concerns
- Who are the key stakeholders?
- What are their primary concerns?
- Are there conflicting requirements?
- How are trade-offs being managed?

### 5. Perform Cost-Benefit Analysis
- What are the development costs?
- What are the operational costs?
- What is the expected ROI?
- What are the opportunity costs?
- What are the risks and their potential costs?

### 6. Identify Business Risks
- What business risks does the architecture introduce?
- What business risks does it mitigate?
- What are the compliance risks?
- What are the competitive risks?

## Output Format

### ✅ Achieved
- List aspects where architecture aligns well with business goals
- Highlight quality attributes that are well-supported
- Note successful business capability mappings

### ⚠️ Concerns
- Identify potential misalignments
- Note quality attributes at risk
- Highlight stakeholder concerns that need attention

### ❌ Not Achieved
- List critical gaps in business alignment
- Identify missing quality attributes
- Note unmet business requirements

### 💡 Recommendations
For each recommendation, provide:
- **Priority**: Critical/High/Medium/Low
- **Business Impact**: Expected benefit to the business
- **Technical Approach**: How to implement
- **Effort Estimate**: Time and resources required
- **Risk**: What happens if not addressed

## Key Questions to Answer
1. Does the architecture support the business strategy?
2. Are quality attributes prioritized correctly?
3. Are stakeholder concerns being addressed?
4. Is the cost justified by the business value?
5. Are business risks adequately managed?
6. Can the architecture adapt to changing business needs?

## Metrics to Consider
- Time to market for new features
- Cost per transaction/user
- Business process efficiency gains
- Customer satisfaction scores
- Revenue impact
- Competitive advantage metrics