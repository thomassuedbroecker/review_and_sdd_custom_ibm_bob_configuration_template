# Architecture Review - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Switch to the Right Review Mode
Select one of the review-oriented modes from Bob's mode selector:
- **🏛️ Architecture Review** for multi-skill reviews
- **🔒 Security & Threat Modeling** for focused security analysis
- **📈 Scalability & Performance** for focused performance analysis
- **🎨 Architecture Patterns** for focused pattern analysis
- **🔧 Maintainability & Technical Debt** for focused maintainability analysis
- **📚 Documentation Review** for focused documentation analysis
- **☁️ 12-Factor Compliance** for focused cloud-native analysis
- **🎯 Business Alignment** for focused business alignment analysis

### 2. Choose Your Review Type
Pick from the examples below based on your needs

### 3. Bob Does the Rest
Bob will read the relevant skills, apply the methodology, and provide structured findings

---

## 📋 Common Review Requests

### Complete Reviews

**Full Architecture Review**
```
"Conduct a comprehensive architecture review using all relevant skills"
```

**Pre-Production Checklist**
```
"Review security, scalability, and 12-factor compliance before production"
```

**Architecture Board Preparation**
```
"Prepare a complete architecture review for the review board"
```

---

### Focused Reviews

**Security Review**
```
"Review security using the security-threat-modeling skill"
"Perform STRIDE threat modeling"
"Check for OWASP Top 10 vulnerabilities"
```

**Performance Review**
```
"Analyze scalability and performance"
"Identify performance bottlenecks"
"Review caching and load balancing strategies"
```

**Technical Debt Assessment**
```
"Analyze technical debt and maintainability"
"Review code complexity and coupling"
"Quantify technical debt"
```

**12-Factor Compliance**
```
"Check 12-factor app compliance"
"Assess cloud-native readiness"
"Review configuration management"
```

**Documentation Review**
```
"Review documentation completeness"
"Check for ADRs and C4 diagrams"
"Assess API documentation quality"
"Review license notices and content provenance"
"Check that Bob modes and skills are aligned with the license evidence resources"
```

**Pattern Review**
```
"Review architecture patterns and best practices"
"Check SOLID principle adherence"
"Identify anti-patterns"
```

**Business Alignment**
```
"Review business alignment and quality attributes"
"Assess stakeholder requirements"
"Evaluate cost-benefit"
```

---

### Multi-Skill Reviews

**Security + Performance**
```
"Review security and scalability"
```

**Maintainability + Documentation**
```
"Review code quality and documentation"
```

**Patterns + Technical Debt**
```
"Review architecture patterns and technical debt"
```

---

## 🎯 What You'll Get

For each review, Bob provides:

### ✅ Achieved
- What's working well
- Standards being met
- Good practices identified

### ⚠️ Concerns
- Areas needing attention
- Potential risks
- Improvement opportunities

### ❌ Not Achieved
- Critical gaps
- Missing requirements
- Compliance violations

### 💡 Recommendations
- Specific actions to take
- Priority levels (Critical/High/Medium/Low)
- Implementation guidance
- Effort estimates

---

## 📚 Available Skills

| # | Skill | Focus Area | File |
|---|-------|------------|------|
| 1 | 🎯 Business Alignment | Strategy & Quality Attributes | `sdd-business-alignment/SKILL.md` |
| 2 | 🔒 Security & Threat Modeling | Security & Compliance | `sdd-security-threat-modeling/SKILL.md` |
| 3 | 📈 Scalability & Performance | Capacity & Performance | `sdd-scalability-performance/SKILL.md` |
| 4 | 🎨 Architecture Patterns | Patterns & Best Practices | `sdd-architecture-patterns/SKILL.md` |
| 5 | 🔧 Maintainability & Tech Debt | Code Quality & Debt | `sdd-maintainability-technical-debt/SKILL.md` |
| 6 | 📚 Documentation | Docs, Diagrams & Provenance | `sdd-documentation-review/SKILL.md` |
| 7 | ☁️ 12-Factor Compliance | Cloud-Native Readiness | `sdd-twelve-factor-compliance/SKILL.md` |
| 8 | 🔎 SDLC Discovery & Gap Analysis | Grill Me Discovery & Skill Gap Checks | `sdd-sdlc-discovery-gap-analysis/SKILL.md` |
| 9 | 🧭 Requirements Management | Requirements & Specifications | `sdd-requirements-management/SKILL.md` |
| 10 | 🔗 Requirements Traceability | Traceability Analysis | `sdd-requirements-traceability/SKILL.md` |
| 11 | 📋 GitHub Issue Traceability | Issue Hierarchy & SDLC Links | `sdd-github-issue-traceability/SKILL.md` |

---

## 💡 Pro Tips

### Tip 1: Be Specific
Instead of: "Review the system"
Try: "Review security and scalability for production readiness"

### Tip 2: Prioritize
Instead of: "Review everything"
Try: "Focus on security and 12-factor compliance first"

### Tip 3: Iterate
Instead of: "Do all reviews at once"
Try: "Start with security, then we'll do performance"

### Tip 4: Provide Context
```
"Review security for a healthcare application that needs HIPAA compliance"
"Analyze scalability for an e-commerce platform expecting 10x growth"
```

### Tip 5: Reference Skills Directly
```
"Use the security-threat-modeling skill to review authentication"
"Apply the twelve-factor-compliance skill to check our deployment"
"Use the documentation-review skill to check license notices, provenance, and mode/skill evidence resources"
```

### Tip 6: Run Reviews from the CLI (no IDE needed)
```bash
# Full architecture review — output to terminal
automations/run_arch_review.sh --repo <name>

# Focused security review saved to a Markdown file
automations/run_arch_review.sh --repo <name> \
  --mode security-review \
  --out reviews/<name>-security-$(date +%Y%m%d).md

# CI mode — auto-approve, JSON output, token budget cap
automations/run_arch_review.sh --repo <name> \
  --yolo --output json --max-coins 500 --out /tmp/review.json
```

See [`automations/README.md`](../../../../../automations/README.md) for full options and troubleshooting.
The `automations/` scripts ship with the template repository, not with the extension.

---

## 🔄 Typical Workflow

```
1. Request Review
   "Review security and scalability"
   
2. Bob Reads Skills
   - sdd-security-threat-modeling/SKILL.md
   - sdd-scalability-performance/SKILL.md
   
3. Bob Analyzes Codebase
   - Checks authentication
   - Reviews scaling strategy
   - Identifies issues
   
4. Bob Provides Findings
   ✅ Achieved: OAuth2 implemented
   ⚠️ Concerns: No rate limiting
   ❌ Not Achieved: Missing auto-scaling
   💡 Recommendations: Add rate limiting, implement auto-scaling
   
5. Team Takes Action
   - Create tickets for recommendations
   - Prioritize by severity
   - Schedule implementation
   
6. Follow-up Review (Optional)
   "Re-review security after implementing rate limiting"
```

---

## 📖 Learn More

- **[Skills Documentation](../../../../skills/)** - Detailed skill information
- **[Review Template](architecture-review-template.md)** - Output format
- **[Usage Guide](architecture-review-guide.md)** - Comprehensive guide
- **[Main README](../../architecture-review-readme.md)** - Full documentation

---

## 🎯 Quick Decision Tree

**Need to prepare for production?**
→ "Review security, scalability, and 12-factor compliance"

**Experiencing performance issues?**
→ "Analyze scalability and performance"

**Planning a refactoring sprint?**
→ "Analyze technical debt and maintainability"

**Preparing for architecture board?**
→ "Conduct comprehensive architecture review"

**Need compliance audit?**
→ "Review security and 12-factor compliance"

**Documentation outdated?**
→ "Review documentation completeness"

**Evaluating architecture decisions?**
→ "Review architecture patterns and best practices"

**Strategic planning?**
→ "Review business alignment and quality attributes"

---

**Version**: 3.0
**Last Updated**: 2026-05-29
