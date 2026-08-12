# Citizen Charter Monitoring System (CCMS)
## Enterprise Backend Architecture & Clean Architecture Specification
**Greater Visakhapatnam Municipal Corporation (GVMC) | Government of Andhra Pradesh**

---

## 1. Executive Summary
This document outlines the scalable, enterprise-grade backend architecture for the **Citizen Charter Monitoring System (CCMS)**. Built on **Node.js, Express.js, TypeScript, PostgreSQL (via Prisma ORM), and Google Gemini Flash AI**, the architecture enforces strict **Clean Architecture** principles separating routing, HTTP handling, business use cases, data persistence, and middleware safeguards.

---

## 2. Complete Enterprise Folder Structure (`src/`)

```
src/
├── config/
│   ├── database.ts
│   ├── env.ts
│   ├── gemini.ts
│   └── logger.ts
├── middleware/
│   ├── auth.middleware.ts
│   ├── role.middleware.ts
│   ├── validation.middleware.ts
│   ├── error.middleware.ts
│   ├── audit.middleware.ts
│   └── rateLimiter.middleware.ts
├── routes/
│   ├── v1/
│   │   ├── auth.routes.ts
│   │   ├── users.routes.ts
│   │   ├── citizens.routes.ts
│   │   ├── officers.routes.ts
│   │   ├── supervisors.routes.ts
│   │   ├── commissioners.routes.ts
│   │   ├── complaints.routes.ts
│   │   ├── analytics.routes.ts
│   │   ├── priority.routes.ts
│   │   ├── risk.routes.ts
│   │   ├── departmentHealth.routes.ts
│   │   ├── officerEfficiency.routes.ts
│   │   ├── notifications.routes.ts
│   │   ├── reports.routes.ts
│   │   ├── gis.routes.ts
│   │   └── ai.routes.ts
│   └── index.ts
├── controllers/
│   ├── auth.controller.ts
│   ├── complaint.controller.ts
│   ├── officerEfficiency.controller.ts
│   ├── departmentHealth.controller.ts
│   └── ai.controller.ts
├── services/
│   ├── auth.service.ts
│   ├── complaint.service.ts
│   ├── priorityEngine.service.ts
│   ├── riskEngine.service.ts
│   ├── departmentHealth.service.ts
│   ├── officerEfficiency.service.ts
│   ├── aiAnalysis.service.ts
│   └── notification.service.ts
├── repositories/
│   ├── user.repository.ts
│   ├── complaint.repository.ts
│   ├── audit.repository.ts
│   └── efficiency.repository.ts
├── models/
│   └── prisma/
│       └── schema.prisma
├── validators/
│   ├── auth.validator.ts
│   ├── complaint.validator.ts
│   └── efficiency.validator.ts
├── utils/
│   ├── jwt.utils.ts
│   ├── bcrypt.utils.ts
│   ├── apiError.utils.ts
│   └── response.utils.ts
├── constants/
│   ├── roles.enum.ts
│   ├── slas.enum.ts
│   └── errorCode.enum.ts
├── types/
│   ├── express.d.ts
│   ├── user.types.ts
│   ├── complaint.types.ts
│   └── efficiency.types.ts
├── scheduler/
│   ├── cron.scheduler.ts
│   └── jobs/
│       ├── slaMonitor.job.ts
│       ├── departmentHealth.job.ts
│       └── officerEfficiency.job.ts
├── uploads/
│   └── temp/
└── logs/
    ├── error/
    ├── combined/
    └── audit/
```

---

## 3. Clean Architecture Layer Responsibilities

1. **Routes (`/routes`)**: Define endpoint paths, HTTP methods, attach validation middleware, and route requests to corresponding controllers.
2. **Controllers (`/controllers`)**: Handle HTTP request/response lifecycles, extract query/body payloads, invoke services, and return standardized JSON responses.
3. **Services (`/services`)**: Encapsulate core business logic, orchestrate repositories, invoke AI inference engines, and execute state transitions (e.g. SLA breach calculation, efficiency score algorithms).
4. **Repositories (`/repositories`)**: Manage data access abstraction layers using Prisma ORM interacting with PostgreSQL.
5. **Middleware (`/middleware`)**: Cross-cutting concerns including JWT verification, RBAC authorization, request rate limiting, audit logging, and centralized exception handling.

---

## 4. Authentication & Role-Based Access Control (RBAC)
- **Token Strategy**: JSON Web Tokens (JWT) with short-lived Access Tokens (15m) and secure HttpOnly Refresh Tokens (7d).
- **Password Security**: Bcrypt hashing with configurable work factor (salt rounds = 12).
- **Roles**:
  - `CITIZEN`: Grievance submission, personal tracking, feedback submission.
  - `OFFICER`: View/update assigned complaints, view personal Officer Efficiency Score.
  - `SUPERVISOR`: Department-wide oversight, workload re-allocation, supervisor dashboard.
  - `COMMISSIONER`: City-wide analytics, department health score, city-wide officer efficiency rankings, AI executive insights.

---

## 5. AI Module Specification (Google Gemini Flash)
- **Integration**: Server-side initialization using `@google/genai` SDK.
- **Capabilities**:
  - Automated complaint categorization & severity classification.
  - Sentiment analysis on citizen feedback.
  - Automated recommendation generation for low-performing officers.
- **Robustness**: Structured JSON parsing schemas, retry logic with exponential backoff, and fallback heuristic rules.

---

## 6. Background Scheduler Engine (Node Cron)
- **SLA Monitoring**: Runs every 10 minutes to scan for overdue grievances and trigger auto-escalations.
- **Officer Efficiency Recalculation**: Executes every 30 minutes and upon key events (resolution, escalation, feedback) to update scores (0-100) across 6 weighted performance dimensions.
- **Department Health Aggregator**: Hourly health index computation per GVMC department.

---

## 7. Development Roadmap
- **Phase 1**: Database schema definition (Prisma + PostgreSQL) & migration scripts.
- **Phase 2**: Core authentication service & JWT middleware implementation.
- **Phase 3**: Complaint lifecycle management & Gemini AI categorization pipeline.
- **Phase 4**: Advanced analytics engines (Department Health & Officer Efficiency).
- **Phase 5**: Comprehensive end-to-end integration testing & security hardening.
