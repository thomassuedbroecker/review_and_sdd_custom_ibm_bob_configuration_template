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
