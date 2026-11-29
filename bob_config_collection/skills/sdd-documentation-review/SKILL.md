# Documentation Review Skill

## Purpose
Evaluate documentation completeness, clarity, currency, license notice coverage, and content-provenance evidence, ensuring architectural decisions and release-facing documentation are well-documented.

## Expertise Areas
- Architecture Decision Records (ADRs)
- C4 Model diagrams (Context, Container, Component, Code)
- UML diagrams (sequence, class, deployment, activity)
- API documentation (OpenAPI, AsyncAPI)
- Runbooks and operational guides
- License and content-provenance documentation
- System context and constraints
- Documentation-as-code practices
- Diagram generation tools (PlantUML, Mermaid, Draw.io)
- README best practices
- Knowledge management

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

### 1. Architecture Decision Records (ADRs)

**ADR Completeness**
- Are significant decisions documented?
- Is there an ADR template?
- Are ADRs numbered and dated?
- Are ADRs stored in version control?

**ADR Content Quality**
- **Title**: Clear and descriptive
- **Status**: Proposed, Accepted, Deprecated, Superseded
- **Context**: Problem and constraints
- **Decision**: What was decided
- **Consequences**: Positive and negative outcomes
- **Alternatives**: Options considered
- **Related Decisions**: Links to other ADRs

**ADR Coverage**
- Technology choices
- Architecture patterns
- Integration approaches
- Data storage decisions
- Security decisions
- Performance trade-offs
- Deployment strategies

### 2. C4 Model Diagrams

**Level 1: System Context**
- Shows the system and its users
- Shows external systems
- Defines system boundaries
- Shows high-level interactions

**Level 2: Container**
- Shows applications and data stores
- Shows technology choices
- Shows inter-container communication
- Shows deployment boundaries

**Level 3: Component**
- Shows components within containers
- Shows component responsibilities
- Shows component interactions
- Shows key abstractions

**Level 4: Code**
- Shows class diagrams (if needed)
- Shows implementation details
- Usually generated from code

**Diagram Quality**
- Are diagrams up-to-date?
- Are they easy to understand?
- Is there a consistent notation?
- Are they version controlled?
- Are they accessible to the team?

### 3. UML Diagrams

**Sequence Diagrams**
- Key user flows documented
- API interactions shown
- Error handling flows
- Authentication flows
- Critical business processes

**Class Diagrams**
- Domain model documented
- Key relationships shown
- Inheritance hierarchies clear
- Design patterns visible

**Deployment Diagrams**
- Infrastructure topology
- Network architecture
- Deployment environments
- Scaling configuration

**Activity Diagrams**
- Business process flows
- Decision points
- Parallel activities
- Error handling paths

### 4. API Documentation

**REST API Documentation**
- OpenAPI/Swagger specification
- Endpoint descriptions
- Request/response examples
- Authentication requirements
- Error codes and messages
- Rate limiting information
- Versioning strategy

**GraphQL API Documentation**
- Schema documentation
- Query examples
- Mutation examples
- Subscription examples
- Error handling
- Authentication

**gRPC API Documentation**
- Protocol buffer definitions
- Service descriptions
- Method documentation
- Error codes
- Streaming patterns

**API Documentation Quality**
- Is it auto-generated from code?
- Are examples provided?
- Is it interactive (Swagger UI)?
- Is it versioned?
- Is it kept up-to-date?

### 5. Runbooks and Operational Guides

**Deployment Runbooks**
- Deployment steps
- Rollback procedures
- Environment configuration
- Pre-deployment checklist
- Post-deployment verification

**Operational Runbooks**
- Monitoring and alerting
- Incident response procedures
- Troubleshooting guides
- Common issues and solutions
- Escalation procedures

**Maintenance Guides**
- Backup and restore procedures
- Database maintenance
- Log rotation
- Certificate renewal
- Dependency updates

### 6. System Documentation

**README Files**
- Project overview
- Getting started guide
- Prerequisites
- Installation instructions
- Configuration
- Usage examples
- Contributing guidelines
- License information

**Architecture Overview**
- System purpose and goals
- High-level architecture
- Key components
- Technology stack
- Design principles
- Quality attributes

**System Context**
- Business context
- User personas
- Use cases
- Constraints
- Assumptions
- Dependencies

### 7. Developer Documentation

**Setup Guides**
- Development environment setup
- IDE configuration
- Local development workflow
- Testing locally
- Debugging tips

**Coding Standards**
- Code style guide
- Naming conventions
- File organization
- Comment guidelines
- Git workflow

**Testing Documentation**
- Testing strategy
- Test types and coverage
- How to run tests
- How to write tests
- Test data management

### 8. Data Documentation

**Data Models**
- Entity-Relationship Diagrams (ERD)
- Database schema
- Data dictionary
- Relationships and constraints
- Indexing strategy

**Data Flow**
- Data sources
- Data transformations
- Data storage
- Data archival
- Data retention policies

### 9. Security Documentation

**Security Architecture**
- Authentication mechanisms
- Authorization model
- Data encryption
- Network security
- Compliance requirements

**Security Procedures**
- Security incident response
- Vulnerability management
- Access control procedures
- Security testing
- Audit logging

### 10. Documentation Maintenance

**Version Control**
- Is documentation in version control?
- Is it versioned with code?
- Are there documentation reviews?
- Is there a documentation owner?

**Currency**
- When was documentation last updated?
- Is there a review schedule?
- Are there outdated sections?
- Is there a deprecation process?

**Accessibility**
- Where is documentation stored?
- Is it easily discoverable?
- Is it searchable?
- Is it accessible to all stakeholders?

### 11. License, Notices, and Provenance Documentation

**Repository License Evidence**
- Is a root `LICENSE` file present and referenced from the README?
- Does `LICENSE_DOCUMENTATION.md` summarize the repository license scope?
- Are exceptions, separately licensed artifacts, and runtime-only dependencies clearly identified?
- Does `.bob/custom_modes.yaml` route license, notice, provenance, and
  resource-license checks through Documentation Review or Configuration Gap
  Detector when the current workflow is insufficient?

**Third-Party Notices**
- Does `THIRD_PARTY_NOTICES.md` list vendored or runtime dependencies that require review?
- Are version snapshots dated and tied to the configured dependency versions?
- Are unpinned or runtime-installed dependencies called out with instructions to regenerate an inventory before bundling or release?

**Content Provenance**
- Does `CONTENT_PROVENANCE.md` cover documentation, scripts, diagrams, images, templates, generated content, and AI-assisted material?
- Are rendered images mapped to editable sources or documented as standalone maintained assets?
- Are copied or adapted templates linked to their source and license?

**External Resource Boundaries**
- Does `.bob/documentation/RESOURCE_LICENSES.md` distinguish conceptual references from copied repository content?
- Are standards, vendor documentation, Creative Commons resources, and package dependencies handled with clear copy/adapt/link rules?
- Are AI-assisted artifacts documented with human review and acceptance evidence where relevant?
- Does `.bob/documentation/KNOWLEDGE_SOURCES.md` keep mode and skill source
  claims synchronized with `.bob/custom_modes.yaml` and `.bob/skills/README.md`?

## Output Format

### ✅ Achieved
- List well-documented areas
- Highlight available diagrams
- Note clear decision records
- Identify good documentation practices

### ⚠️ Concerns
- Incomplete documentation
- Outdated diagrams
- Missing rationales
- Inconsistent documentation

### ❌ Not Achieved
- Critical documentation gaps
- No architectural diagrams
- Undocumented decisions
- Missing operational guides

### 📚 Documentation Checklist
| Document Type | Status | Last Updated | Quality | Priority |
|--------------|--------|--------------|---------|----------|
| ADRs | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐⭐ | High |
| C4 Context | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | High |
| C4 Container | ✅/⚠️/❌ | [date] | ⭐⭐⭐☆☆ | High |
| C4 Component | ✅/⚠️/❌ | [date] | ⭐⭐☆☆☆ | Medium |
| Sequence Diagrams | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | Medium |
| API Docs | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐⭐ | High |
| Deployment Diagram | ✅/⚠️/❌ | [date] | ⭐⭐⭐☆☆ | High |
| Runbooks | ✅/⚠️/❌ | [date] | ⭐⭐☆☆☆ | High |
| README | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | High |
| License Documentation | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | High |
| Third-Party Notices | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | High |
| Content Provenance | ✅/⚠️/❌ | [date] | ⭐⭐⭐⭐☆ | High |
| Resource License Map | ✅/⚠️/❌ | [date] | ⭐⭐⭐☆☆ | Medium |
| Data Models | ✅/⚠️/❌ | [date] | ⭐⭐⭐☆☆ | Medium |

### 💡 Recommendations
For each documentation gap:
- **Priority**: Critical/High/Medium/Low
- **Missing**: What documentation is missing
- **Action**: Specific documentation to create
- **Template**: Suggested format or tool
- **Owner**: Who should create it
- **Effort**: Time estimate
- **Benefits**: Why it's important

## Key Questions to Answer
1. Are architectural decisions documented?
2. Are diagrams current and accurate?
3. Is the API well-documented?
4. Are operational procedures documented?
5. Can new team members onboard easily?
6. Is documentation maintained regularly?
7. Is documentation accessible to stakeholders?
8. Are there documentation standards?
9. Are license, third-party notice, and content-provenance documents complete enough for release review?
10. Are external resources linked or cited instead of copied without license review?

## Documentation Best Practices
- ✅ **Documentation as Code**: Store in version control
- ✅ **Living Documentation**: Keep it up-to-date
- ✅ **Automated Generation**: Generate from code where possible
- ✅ **Consistent Format**: Use templates and standards
- ✅ **Searchable**: Make it easy to find
- ✅ **Versioned**: Track changes over time
- ✅ **Reviewed**: Include in code reviews
- ✅ **Accessible**: Available to all stakeholders
- ✅ **Provenance Aware**: Record ownership, license scope, and source evidence for distributable assets

## Documentation Tools
- **Diagrams**: PlantUML, Mermaid, Draw.io, Lucidchart
- **API Docs**: Swagger/OpenAPI, Postman, GraphQL Playground
- **ADRs**: adr-tools, log4brains
- **Wikis**: Confluence, Notion, GitHub Wiki
- **Static Sites**: MkDocs, Docusaurus, GitBook
- **Diagrams as Code**: Structurizr, Diagrams.net

## Common Documentation Anti-Patterns
- ❌ **Outdated Documentation**: Not maintained
- ❌ **Over-Documentation**: Too much detail
- ❌ **Under-Documentation**: Too little information
- ❌ **Scattered Documentation**: No central location
- ❌ **Duplicate Documentation**: Same info in multiple places
- ❌ **Code Comments as Documentation**: Should be supplementary
- ❌ **No Documentation Standards**: Inconsistent format
- ❌ **Documentation Debt**: Accumulating gaps
- ❌ **Missing Provenance**: Assets, generated material, or adapted templates lack source and license evidence
