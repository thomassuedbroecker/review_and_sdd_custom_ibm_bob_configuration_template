# Scalability & Performance Review Skill

## Purpose
Evaluate system capacity, identify bottlenecks, and provide performance optimization recommendations.

## Expertise Areas
- Horizontal and vertical scaling strategies
- Load balancing and distribution
- Caching strategies (CDN, application, database)
- Database optimization and indexing
- Asynchronous processing and message queues
- Performance benchmarking and profiling
- Capacity planning
- SLA and SLO definition
- Content Delivery Networks (CDN)
- Auto-scaling and elasticity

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

### 1. Current Load Analysis
- What is the current traffic volume?
- What are the peak load patterns?
- What is the growth trajectory?
- What are the resource utilization metrics (CPU, memory, disk, network)?
- What are the current response times?

### 2. Scaling Strategy Assessment

**Horizontal Scaling (Scale Out)**
- Can the application scale horizontally?
- Are there stateless components?
- How is session management handled?
- Is there a load balancer?
- How are instances added/removed?

**Vertical Scaling (Scale Up)**
- What are the vertical scaling limits?
- Are there resource bottlenecks?
- Is vertical scaling cost-effective?
- What is the maximum instance size?

**Auto-Scaling**
- Is auto-scaling configured?
- What are the scaling triggers?
- What are the scaling policies?
- How quickly can the system scale?

### 3. Load Balancing
- What load balancing strategy is used (round-robin, least connections, IP hash)?
- Is there health checking?
- How is traffic distributed across regions?
- Is there session affinity/sticky sessions?
- Are there circuit breakers?

### 4. Caching Strategy

**CDN Caching**
- Is static content cached at the edge?
- What is the cache hit ratio?
- What is the cache invalidation strategy?

**Application Caching**
- What caching technology is used (Redis, Memcached)?
- What data is cached?
- What is the cache eviction policy?
- How is cache consistency maintained?

**Database Caching**
- Is there query result caching?
- Are there materialized views?
- Is there read replica caching?

### 5. Database Performance

**Query Optimization**
- Are queries optimized?
- Are there proper indexes?
- Are there N+1 query problems?
- Is there query result pagination?

**Database Scaling**
- Is there read/write splitting?
- Are there read replicas?
- Is there database sharding?
- Is there connection pooling?

**Database Technology**
- Is the right database type used (SQL vs. NoSQL)?
- Are there polyglot persistence patterns?
- Is there database partitioning?

### 6. Asynchronous Processing
- Are long-running tasks asynchronous?
- Is there a message queue (RabbitMQ, Kafka, SQS)?
- Are there background workers?
- How is task retry handled?
- Is there dead letter queue handling?

### 7. API Performance
- What are the API response times?
- Is there API rate limiting?
- Is there API throttling?
- Are there bulk operations?
- Is there GraphQL query complexity limiting?

### 8. Network Performance
- What is the network latency?
- Is there geographic distribution?
- Are there multiple availability zones?
- Is there edge computing?
- What is the bandwidth utilization?

### 9. Resource Optimization
- Are resources right-sized?
- Is there resource waste?
- Are there cost optimization opportunities?
- Is there serverless consideration?

## Performance Metrics

### Response Time Metrics
- **p50 (median)**: 50th percentile response time
- **p95**: 95th percentile response time
- **p99**: 99th percentile response time
- **p99.9**: 99.9th percentile response time

### Throughput Metrics
- Requests per second (RPS)
- Transactions per second (TPS)
- Messages per second

### Resource Metrics
- CPU utilization
- Memory utilization
- Disk I/O
- Network I/O
- Database connections

### Availability Metrics
- Uptime percentage
- Mean Time Between Failures (MTBF)
- Mean Time To Recovery (MTTR)
- Error rate

## Output Format

### ✅ Achieved
- List effective scaling mechanisms
- Highlight good performance optimizations
- Note successful caching strategies
- Identify well-optimized components

### ⚠️ Concerns
- Potential bottlenecks
- Scalability limitations
- Performance risks
- Resource inefficiencies

### ❌ Not Achieved
- Critical scalability gaps
- Performance issues
- Unmet response time goals
- Resource constraints

### 📊 Performance Metrics Table
| Metric | Target | Current | Status | Notes |
|--------|--------|---------|--------|-------|
| Response Time (p95) | [target] | [current] | ✅/⚠️/❌ | [notes] |
| Throughput (RPS) | [target] | [current] | ✅/⚠️/❌ | [notes] |
| Concurrent Users | [target] | [current] | ✅/⚠️/❌ | [notes] |
| CPU Utilization | [target] | [current] | ✅/⚠️/❌ | [notes] |
| Memory Utilization | [target] | [current] | ✅/⚠️/❌ | [notes] |
| Error Rate | [target] | [current] | ✅/⚠️/❌ | [notes] |

### 💡 Recommendations
For each performance issue:
- **Priority**: Critical/High/Medium/Low
- **Bottleneck**: Specific performance bottleneck
- **Solution**: Optimization approach
- **Expected Improvement**: Performance gain estimate
- **Effort**: Implementation complexity
- **Cost Impact**: Infrastructure cost changes

## Key Questions to Answer
1. Can the system handle expected growth?
2. What are the current bottlenecks?
3. Are response times meeting SLAs?
4. Is the caching strategy effective?
5. Can the system scale cost-effectively?
6. Are there single points of failure?
7. Is the database optimized?
8. Are resources efficiently utilized?

## Performance Testing Checklist
- [ ] Load testing performed
- [ ] Stress testing performed
- [ ] Spike testing performed
- [ ] Endurance testing performed
- [ ] Scalability testing performed
- [ ] Performance baselines established
- [ ] Performance monitoring in place
- [ ] Alerting configured for performance issues
- [ ] Performance budgets defined
- [ ] Regular performance reviews scheduled

## Common Performance Anti-Patterns
- ❌ N+1 query problems
- ❌ Missing database indexes
- ❌ Synchronous processing of long tasks
- ❌ No caching strategy
- ❌ Single point of failure
- ❌ No connection pooling
- ❌ Inefficient serialization
- ❌ Memory leaks
- ❌ Blocking I/O operations
- ❌ Over-fetching data