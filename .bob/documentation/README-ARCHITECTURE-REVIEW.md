# Bob Custom Modes and Skills Overview

A modular, skill-based Bob configuration for architecture review,
specification-driven development, configuration gap detection, and GitHub
issue generation.

## 📋 Overview

This configuration provides:

- **12 Custom Modes** (the template's out-of-the-box `.bob/` ships the first 11;
  the license impact analysis mode is installed on demand with the extension)
  - 1 orchestrator review mode
  - 7 focused review modes
  - 1 specification-driven development mode
  - 1 configuration gap detection mode
  - 1 GitHub issue generator mode
  - 1 license impact analysis mode
- **13 Reusable Skills**
  - 7 architecture review skills
  - 1 Mermaid diagram readability skill
  - 1 SDLC discovery and gap-analysis skill
  - 1 requirements management skill
  - 1 requirements traceability analysis skill
  - 1 GitHub issue traceability skill
  - 1 AI regulatory compliance provenance skill

This modular approach provides:
- ✅ **Flexibility**: Use broad orchestration or focused modes
- ✅ **Reusability**: Skills can be used across projects and modes
- ✅ **Consistency**: Shared methodologies across workflows
- ✅ **Maintainability**: Update modes and skills independently
- ✅ **Extensibility**: Add new modes or skills incrementally

## 🎯 Configuration Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        Custom Modes                          │
├──────────────────────────────────────────────────────────────┤
│ 🏛️ Architecture Review      - Orchestrates review skills     │
│ 🧭 Spec-Driven Development  - Drives requirements/spec work  │
│ 🔒 Security Review          - Focused security analysis      │
│ 📈 Scalability Review       - Focused performance analysis   │
│ 🎨 Patterns Review          - Focused pattern analysis       │
│ 🔧 Maintainability Review   - Focused code quality review    │
│ 📚 Documentation Review     - Docs, notices, provenance      │
│ ☁️ 12-Factor Review         - Focused cloud-native review    │
│ 🎯 Business Alignment       - Focused business alignment     │
│ 🔍 Config Gap Detector      - Detects missing capabilities   │
│ 📋 GitHub Issue Generator   - Converts tasks into issues     │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ Uses
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                      Reusable Skills                         │
├──────────────────────────────────────────────────────────────┤
│ 1. Business Alignment                                        │
│ 2. Security & Threat Modeling                                │
│ 3. Scalability & Performance                                 │
│ 4. Architecture Patterns                                     │
│ 5. Maintainability & Technical Debt                          │
│ 6. Documentation Review                                      │
│ 7. 12-Factor Compliance                                      │
│ 8. SDLC Discovery and Gap Analysis                           │
│ 9. Requirements Management                                   │
│ 10. Requirements Traceability Analysis                       │
│ 11. GitHub Issue Traceability                                │
│ 12. AI Regulatory Compliance Provenance                      │
└──────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### 1. Activate the Appropriate Mode

Choose the mode that matches your task in Bob:

- **🏛️ Architecture Review** for multi-skill or broad architecture reviews
- **🧭 Spec-Driven Development** for requirements, specifications, and prompt engineering
- **Focused review modes** for a single review domain
- **🔍 Configuration Gap Detector** when current capabilities seem insufficient
- **📋 GitHub Issue Generator** for converting findings and plans into issues

### 2. Request the Task

**Architecture Review**
```text
"Conduct a comprehensive architecture review using all relevant skills"
"Review security, scalability, and 12-factor compliance before production"
```

**Spec-Driven Development**
```text
"Help me define requirements for a new project"
"Review this specification for completeness and testability"
"Turn these notes into structured functional and non-functional requirements"
```

**Configuration Gap Detection**
```text
"Check whether the current Bob configuration is sufficient for this task"
"Identify missing modes or skills for regulated medical software reviews"
```

**GitHub Issue Generation**
```text
"Convert the architecture review findings into GitHub issues"
"Turn this plan into a GitHub issue backlog"
```

### 3. Bob Will

1. Read the relevant mode instructions
2. Read the relevant skill file(s)
3. Apply the documented methodology
4. Produce structured, actionable output

## 🧩 Available Modes

### 1. 🏛️ Architecture Review (`arch-review`)
Orchestrates architecture reviews using reusable review skills.

**Use When**:
- You need a comprehensive review
- You want multiple review areas combined
- You need pre-production validation

### 2. 🧭 Spec-Driven Development (`sdd`)
Supports requirements management, specification creation, and prompt engineering across the SDLC.

**Use When**:
- You need to define or refine requirements
- You want to create or review specifications
- You need prompt engineering support for AI-assisted development

### 3. 🔒 Security & Threat Modeling (`security-review`)
Focused security architecture and threat analysis.

### 4. 📈 Scalability & Performance (`scalability-review`)
Focused scalability and performance analysis.

### 5. 🎨 Architecture Patterns (`patterns-review`)
Focused architecture pattern and design review.

### 6. 🔧 Maintainability & Technical Debt (`maintainability-review`)
Focused maintainability and technical debt analysis.

### 7. 📚 Documentation Review (`documentation-review`)
Focused architecture documentation, diagram, license notice, and
content-provenance review.

### 8. ☁️ 12-Factor Compliance (`twelve-factor-review`)
Focused cloud-native and 12-factor compliance review.

### 9. 🎯 Business Alignment (`business-alignment-review`)
Focused business goals and quality attribute review.

### 10. 🔍 Configuration Gap Detector (`config-gap-detector`)
Detects missing capabilities and proposes new modes or skills.

### 11. 📋 GitHub Issue Generator (`github-issue-generator`)
Converts todo lists, review findings, and SDD requirements into structured
GitHub issues. Use the Python scripts in `../scripts/` for batch operations.
The configured GitHub MCP server is a legacy interactive option whose npm
package is deprecated and should be replaced before production use.

## 📚 Available Skills

### 1. 🎯 Business Alignment
**File**: `.bob/skills/sdd-business-alignment/SKILL.md`

Evaluates how well the architecture supports organizational goals and quality attributes.

### 2. 🔒 Security & Threat Modeling
**File**: `.bob/skills/sdd-security-threat-modeling/SKILL.md`

Identifies security gaps, potential attack vectors, and provides security recommendations.

### 3. 📈 Scalability & Performance
**File**: `.bob/skills/sdd-scalability-performance/SKILL.md`

Evaluates system capacity, identifies bottlenecks, and provides performance optimization recommendations.

### 4. 🎨 Architecture Patterns
**File**: `.bob/skills/sdd-architecture-patterns/SKILL.md`

Evaluates pattern usage, identifies anti-patterns, and recommends appropriate patterns.

### 5. 🔧 Maintainability & Technical Debt
**File**: `.bob/skills/sdd-maintainability-technical-debt/SKILL.md`

Identifies maintainability issues, quantifies technical debt, and provides refactoring recommendations.

### 6. 📚 Documentation Review
**File**: `.bob/skills/sdd-documentation-review/SKILL.md`

Evaluates documentation completeness, clarity, currency, license notice
coverage, content-provenance evidence, and mode/skill source alignment.

### 7. ☁️ 12-Factor Compliance
**File**: `.bob/skills/sdd-twelve-factor-compliance/SKILL.md`

Evaluates compliance with 12-factor app methodology and provides cloud-native recommendations.

### 8. 🧭 Requirements Management
**File**: `.bob/skills/sdd-requirements-management/SKILL.md`

Supports elicitation, documentation, prioritization, validation, and traceability of requirements.

### 9. 🔎 SDLC Discovery and Gap Analysis
**File**: `.bob/skills/sdd-sdlc-discovery-gap-analysis/SKILL.md`

Uses the Grill Me discovery pattern to classify the SDLC phase, clarify user
intent, select modes and skills, and detect missing SDD or architecture-review
capabilities.

### 10. 🔗 Requirements Traceability Analysis
**File**: `.bob/skills/sdd-requirements-traceability/SKILL.md`

Validates forward and backward traceability, detects orphaned artifacts, and
supports coverage reporting across requirements, design, implementation, and
tests.

### 11. 📋 GitHub Issue Traceability
**File**: `.bob/skills/sdd-github-issue-traceability/SKILL.md`

Structures GitHub issues with SDLC traceability metadata, issue hierarchy, and
requirement-to-implementation links.

### 12. ⚖️ AI Regulatory Compliance
**File**: `.bob/skills/ai-regulatory-compliance/SKILL.md`

Generates an AI Regulatory Compliance Provenance document (EU AI Act, GDPR)
describing how an application was built with an AI coding assistant. Requires a
`task-history/` folder of exported session files.

### 13. 🧩 Mermaid Diagram Readability
**File**: `.bob/skills/sdd-mermaid-diagram-readability/SKILL.md`

Reviews and improves the readability of Mermaid diagrams in Markdown (diagram
type fit, complexity, labels, accessibility). Used by Documentation Review and
read by every mode before it writes or changes a Mermaid diagram.

## 💡 Usage Examples

### Example 1: Complete Architecture Review
```text
User: "Conduct a comprehensive architecture review of this system"
```

### Example 2: Security-Focused Review
```text
User: "Review security using the security-threat-modeling skill"
```

### Example 3: Specification Review
```text
User: "Review this specification for completeness, consistency, and testability"
```

### Example 4: Requirements Definition
```text
User: "Help me define functional and non-functional requirements for a new feature"
```

### Example 5: Configuration Gap Detection
```text
User: "Do we need a dedicated compliance mode for medical devices?"
```

### Example 6: GitHub Issue Generation
```text
User: "Convert the architecture review findings into GitHub issues"
```

## 📊 Output Patterns

Depending on the mode and skill, Bob typically provides:

### ✅ Achieved
What is already strong or complete

### ⚠️ Concerns
Areas needing attention or clarification

### ❌ Not Achieved
Critical gaps or missing elements

### 💡 Recommendations
Specific next actions, priorities, and improvements

## 🎓 Benefits of the Modular Approach

### For Architects and Engineers
- ✅ **Consistent methodology** across reviews and specification work
- ✅ **Reusable expertise** codified in skills
- ✅ **Flexible scope** from focused analysis to orchestration
- ✅ **Easy extension** with new modes and skills

### For Teams
- ✅ **Knowledge sharing** through documented modes and skills
- ✅ **Faster onboarding** with clear workflows
- ✅ **Quality assurance** with structured checklists
- ✅ **Continuous improvement** through modular updates

## 🧠 Context Efficiency, Parallel Subtasks & Task Handoff

All modes and skills share the same working rules for large reviews:

- **Resume**: if `task-handoff.md` exists in the workspace root or in
  `repos/<name>/`, Bob reads it first and continues from its "Next steps".
- **Small context**: each skill file is read once; files are searched before
  they are read, only relevant ranges are loaded, and evidence is cited as
  `path:line`.
- **Parallel subtasks**: the Architecture Review mode dispatches one subtask
  (`new_task`) per selected review skill. Each subtask reads only its own
  skill and returns a compact summary (assessment, top findings with severity
  and `path:line` evidence, recommendations). The final report is synthesized
  from those summaries.
- **Handoff**: when a review is too large for one task or ends unfinished, Bob
  writes a short `task-handoff.md` (goal and scope; SDLC phase, mode, skills;
  done; open items; decisions; next steps). Writing it is allowed in read-only
  reviews.

Example: *"Run a complete architecture review of repos/shop-api with one
subtask per area"*, later followed by *"Continue the review from
repos/shop-api/task-handoff.md."*

## 🔧 Customization

### 1. Modify Existing Skills
Edit the skill files (`.bob/skills/<skill>/SKILL.md`) to:
- Add organization-specific requirements
- Include custom compliance checks
- Reference internal standards
- Extend review or requirements workflows

### 2. Create New Skills
Copy an existing skill and customize it for your domain.

### 3. Add New Modes
Update the mode definitions (`.bob/custom_modes.yaml`) when a new role, workflow, or behavior style is needed.

## 📖 Documentation

- **[Skills README](../skills/)** - Detailed skill documentation
- **[Knowledge Sources](KNOWLEDGE_SOURCES.md)** - Where mode and skill guidance comes from
- **[Architecture Review Quick Start](guides/QUICK-START.md)** - Review-oriented quick start
- **[Architecture Review Guide](guides/architecture-review-guide.md)** - Detailed review guidance
- **[SDD Guide](SDD-README.md)** - Spec-driven development documentation
- **[GitHub Issue Generator Guide](GITHUB-ISSUE-GENERATOR-MODE.md)** - GitHub issue workflow

## 🆘 Support

For questions or issues:
1. Review the [Skills README](../skills/)
2. Check the relevant guide in `guides/`
3. Review `.bob/custom_modes.yaml`
4. Use Configuration Gap Detector when capabilities appear incomplete

## 🔄 Version History

- **v3.3** (2026-05-31) - Aligned traceability and documentation maintenance
  - Added the requirements traceability analysis skill to the inventory
  - Added a local Markdown link checker

- **v3.2** (2026-05-31) - Aligned documentation with implemented workflows
  - Corrected the Architecture Review skill path to `.bob/skills/`
  - Corrected the Configuration Gap Detector skill path to `.bob/skills/`
  - Documented Python scripts as the batch GitHub issue-management path
  - Clarified that the configured GitHub MCP package is deprecated

- **v3.1** (2026-05-30) - Added GitHub issue generator documentation
  - Documented GitHub issue generation workflow
  - Updated mode inventory to 11 modes

- **v3.0** (2026-05-29) - Multi-mode configuration aligned with current `.bob` setup
  - Added Spec-Driven Development mode
  - Documented focused review modes
  - Documented Configuration Gap Detector
  - Updated skill inventory to 8 skills

- **v2.0** (2026-03-31) - Skill-based modular architecture review approach
- **v1.0** (2026-03-31) - Initial architecture review release

---

**Created**: 2026-03-31
**Last Updated**: 2026-05-31
**Version**: 3.3
**Modes**: 11
**Skills**: 11

For the latest updates, check `.bob/custom_modes.yaml` and the documentation regularly.
