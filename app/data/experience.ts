import type { Job } from "@/app/types";

export const jobs: Job[] = [
  {
    company: "Independent Applied Systems & AI Engineering Research",
    logo: "/img/companies/research.svg",
    role: "Lead Systems & AI Engineering Researcher",
    period: "Mar 2024 - Present",
    location: "Houston, TX (Remote)",
    desc: "Architected and published a co-invented Indian Patent (IPO App. No. 202541026299) for a 21 CFR Part 11-compliant RBAC and audit-trail platform. Engineered an open-source Enterprise LLM Gateway with sub-20ms OAuth 2.0 / OIDC SSO token verification, an end-to-end Clinical RAG pipeline with FAISS vector retrieval, and high-throughput Java 21 / Spring Boot 3 microservices sustained at 12,000+ req/sec with Dockerized AWS deployments.",
    stack:
      "Python 3.12, FastAPI, Java 21, Spring Boot 3.2, React 18, TypeScript, Next.js, PostgreSQL 16, Redis, FAISS, Hugging Face, Docker, AWS ECS Fargate, Terraform, GitHub Actions",
    overview:
      "Conducting applied systems and AI engineering research across enterprise identity & access management, clinical AI compliance, and cloud-native infrastructure - resulting in a published Indian patent, open-source reference platforms, and 11 academic citations.",
    highlights: [
      {
        label: "Published Indian Patent - 21 CFR Part 11 RBAC Platform",
        detail:
          "Co-invented and filed a fully compliant 21 CFR Part 11 RBAC & audit-trail platform (IPO App. No. 202541026299, published 2025) covering immutable audit logs, role hierarchy enforcement, and electronic signature workflows for clinical and regulated environments.",
      },
      {
        label: "Enterprise LLM Gateway & Zero-Trust IAM",
        detail:
          "Engineered an open-source Enterprise LLM Gateway implementing OAuth 2.0 / OIDC multi-tenant SSO with sub-20ms token verification, RBAC policy enforcement, and PII sanitization guardrails - reducing SSO onboarding time by 90%.",
      },
      {
        label: "Clinical RAG Pipeline & FAISS Semantic Search",
        detail:
          "Built end-to-end Clinical RAG pipelines using FAISS vector indexing and Hugging Face sentence transformers, delivering sub-200ms semantic retrieval across clinical and compliance documentation with automated PII redaction.",
      },
      {
        label: "High-Throughput Java 21 & Spring Boot Microservices",
        detail:
          "Architected asynchronous Java 21 / Spring Boot 3.2 microservice APIs and Redis distributed caching proxies sustaining 12,000+ req/sec at sub-15ms P99 latency with zero-downtime AWS ECS Fargate deployments.",
      },
      {
        label: "React 18 & Next.js Observability Portals",
        detail:
          "Developed full-stack observability portals in React 18, Next.js, and TypeScript with TanStack Query and real-time WebSocket telemetry streams, validated end-to-end with Playwright and Jest suites.",
      },
      {
        label: "Declarative Cloud Automation (AWS + Terraform)",
        detail:
          "Architected containerized deployments on AWS (ECS Fargate, RDS PostgreSQL 16, S3, IAM) using Terraform Infrastructure-as-Code and automated GitHub Actions CI/CD pipelines with security scanning gates.",
      },
    ],
    metrics: [
      "Published Indian Patent - IPO App. No. 202541026299 (2025)",
      "11 academic citations across published research platforms",
      "Sub-20ms OAuth 2.0 / OIDC SSO token verification gateway",
      "12,000+ req/sec sustained throughput at sub-15ms P99 latency",
      "90% reduction in SSO partner onboarding time",
      "No Visa Sponsorship Required (Authorized to Work in US - H-4 EAD)",
    ],
    stackList: [
      "Python 3.12",
      "FastAPI",
      "Java 21",
      "Spring Boot 3.2",
      "React 18",
      "Next.js",
      "TypeScript",
      "PostgreSQL 16",
      "Redis",
      "FAISS",
      "Hugging Face",
      "Docker",
      "AWS ECS",
      "Terraform",
    ],
    problemStatement:
      "Regulated clinical and enterprise environments require patent-grade 21 CFR Part 11 RBAC compliance, sub-second LLM gateway IAM enforcement, and semantic search over sensitive documentation - none available as open-source reference implementations.",
    solutions: [
      {
        title: "21 CFR Part 11 RBAC & Audit Platform (Patented)",
        desc: "Co-invented and filed a patent-grade compliance platform enforcing immutable audit trails, role hierarchy, and electronic signature workflows for regulated clinical environments.",
      },
      {
        title: "Enterprise LLM Gateway with Zero-Trust IAM",
        desc: "Built open-source OAuth 2.0 / OIDC multi-tenant SSO gateway with sub-20ms verification, RBAC enforcement, and automated PII guardrails for enterprise LLM integrations.",
      },
    ],
  },
  {
    company: "Viasat Inc.",
    logo: "/img/companies/viasat.svg",
    role: "Senior Software Engineer - I (Full-Time Direct Hire)",
    period: "Jan 2023 - Feb 2024",
    location: "Chennai, India",
    desc: "Spearheaded Commercial Aviation ground-to-air microservices and real-time fleet telemetry, scaling platform availability to 99.99% across 1,000+ commercial aircraft (Delta Air Lines). Executed zero-downtime Multi-AZ RDS MySQL upgrades and automated enterprise TLS/SSL certificate lifecycles across 500+ edge gateways.",
    stack:
      "Python, FastAPI, AWS (ECS, RDS Aurora/MySQL), CloudFormation, Redis, MySQL, OAuth 2.0, Okta, Palo Alto, Aruba",
    overview:
      "Led senior backend architecture and cloud reliability engineering across Viasat's flagship Commercial Aviation platform. Delivered 99.99% network uptime across commercial airline fleets, automated enterprise security gateways, and executed multi-terabyte zero-downtime database upgrades.",
    highlights: [
      {
        label: "Commercial Air Network Access",
        detail:
          "Scaled real-time passenger portal and telemetry API microservices to 99.99% uptime across 1,000+ commercial aircraft (Delta Air Lines) with asynchronous Python FastAPI gateways and distributed Redis caching.",
      },
      {
        label: "Zero-Downtime Multi-AZ Database Migrations",
        detail:
          "Executed live schema migrations across multi-terabyte AWS RDS MySQL clusters (v5.6 to 5.7 and 8.0) with zero customer downtime and zero data loss.",
      },
      {
        label: "Enterprise Security & TLS Automation",
        detail:
          "Automated enterprise TLS/SSL certificate lifecycle across 500+ edge gateways (Viasat Spotlight Award) and decoupled OAuth 2.0 / SAML identity routing (reducing partner onboarding from 3 weeks to 2 days).",
      },
      {
        label: "High-Assurance Telemetry Resiliency",
        detail:
          "Hardened in-flight fleet connectivity across intermittent satellite links by implementing exponential backoff retry algorithms, store-and-forward edge queues, and synthetic health-check heartbeats.",
      },
    ],
    metrics: [
      "99.99% in-flight network availability across 1,000+ aircraft",
      "500+ edge endpoints automated with zero-outage certificate renewals",
      "Viasat Spotlight Award & Architecture Commendation recipient",
      "Promoted to Senior Software Engineer - I (Full-Time Direct Hire)",
    ],
    recognition: [
      "Viasat Spotlight Award: Automated Certificate Lifecycle Management",
      "Architecture Commendation: Decoupled OAuth 2.0 Gateway Routing",
      "Senior SWE - I Promotion (Full-Time Direct Hire)",
    ],
    stackList: [
      "Python",
      "FastAPI",
      "AWS ECS",
      "AWS RDS",
      "CloudFormation",
      "Redis",
      "MySQL",
      "OAuth 2.0",
      "Palo Alto Firewalls",
      "Aruba Networks",
      "Pytest",
    ],
    problemStatement:
      "Commercial in-flight broadband networks require sub-second access control, strict compliance, multi-aircraft telemetry synchronization, and zero downtime across global satellite transitions.",
    solutions: [
      {
        title: "Edge Resilience & Telemetry Buffering",
        desc: "Engineered Python store-and-forward edge queueing services caching operational metrics locally on the aircraft during orbital handoffs.",
      },
      {
        title: "Automated Certificate Lifecycle Daemon",
        desc: "Developed a Python daemon automating TLS/SSL certificate verification, revocation, and renewal across 500+ edge gateways.",
      },
    ],
  },
  {
    company: "Viasat Inc.",
    logo: "/img/companies/viasat.svg",
    role: "Software Engineer II (Full-Time Direct Hire)",
    period: "Jan 2021 - Dec 2022",
    location: "Chennai, India",
    desc: "Led microservices API design, cloud migration, and developer productivity tooling across Viasat cloud platform. Won CEO Performance Award (2021) for outstanding contribution to platform reliability.",
    stack:
      "Python, Django, AWS, Docker, Kubernetes, PostgreSQL, Jenkins, Groovy, Redis, OpenAPI, REST APIs",
    overview:
      "Designed and deployed cloud-native backend services, unified internal developer platforms, and built distributed observability pipelines across multi-team engineering orgs.",
    highlights: [
      {
        label: "Distributed API Microservices",
        detail:
          "Architected 15+ containerized Python microservices on AWS ECS, implementing clean domain-driven architecture and asynchronous message queues.",
      },
      {
        label: "Internal Developer Platform (CandEx 2.0)",
        detail:
          "Scaled centralized talent platform to 500+ internal users with Sphinx full-text search indexing 10,000+ profiles with sub-180ms query times.",
      },
      {
        label: "CI/CD & Pipeline Modernization",
        detail:
          "Reduced build and deployment cycle times by 40% across 50+ Jenkins nodes by authoring reusable Groovy pipeline shared libraries.",
      },
      {
        label: "CEO Recognition & Focal Bonus",
        detail:
          "Selected by executive leadership for the 2021 Viasat CEO Discretionary Performance Award for high-impact infrastructure delivery.",
      },
    ],
    metrics: [
      "15+ production microservices deployed to AWS ECS",
      "40% reduction in CI/CD pipeline verification latency",
      "Viasat CEO Discretionary Performance Award (2021)",
      "Promoted to Software Engineer II (Full-Time Direct Hire)",
    ],
    recognition: [
      "Viasat CEO Discretionary Performance Award (2021)",
      "Executive Merit Promotion to Software Engineer II (Full-Time Direct Hire)",
    ],
    stackList: [
      "Python",
      "Django",
      "AWS",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "Jenkins",
      "Groovy",
      "Redis",
      "OpenAPI",
    ],
    problemStatement:
      "Engineering teams faced fragmented developer tooling, unstandardized deployment pipelines, and high onboarding friction across distributed microservices.",
    solutions: [
      {
        title: "Standardized CI/CD Shared Libraries",
        desc: "Authored modular Jenkins Groovy libraries incorporating automated security scanning, container image signing, and deployment smoke tests.",
      },
      {
        title: "Unified Service Registry & API Docs",
        desc: "Built automated OpenAPI documentation aggregator enabling real-time schema validation and interactive API exploration for engineering teams.",
      },
    ],
  },
  {
    company: "Viasat Inc.",
    logo: "/img/companies/viasat.svg",
    role: "Software Engineer I (Full-Time Direct Hire)",
    period: "Jun 2018 - Dec 2020",
    location: "Chennai, India",
    desc: "Built full-stack internal developer tools, pipeline automation, and automated test frameworks. Won 1st Place in the Viasat Global IoT Hackathon (2019) among 24 international engineering teams.",
    stack:
      "Python, Flask, React, Jenkins, Groovy, Robot Framework, MariaDB, Linux, Bash",
    overview:
      "Joined Viasat full-time following campus recruitment. Engineered telemetry dashboards, automated pre-merge regression verification suites, and contributed to internal talent search platforms.",
    highlights: [
      {
        label: "Pipeline Observability Dashboard (PAT)",
        detail:
          "Engineered real-time pipeline observability dashboard in React and Python Flask aggregating telemetry, build execution times, and open defect trends across 50+ Jenkins nodes.",
      },
      {
        label: "Pre-Merge Regression Verification",
        detail:
          "Standardized release quality gates by programming automated pre-merge regression verification pipelines in Groovy, preventing breaking API regressions from reaching staging.",
      },
      {
        label: "End-to-End Test Automation",
        detail:
          "Authored comprehensive regression test suites spanning frontend UI and backend handshakes using Robot Framework, executing 100+ automated test scenarios per release candidate.",
      },
      {
        label: "Global IoT Hackathon Winner",
        detail:
          "Won 1st place in Viasat Global IoT Hackathon (2019) for designing an edge telemetry prototyping solution.",
      },
    ],
    metrics: [
      "40% reduction in release cycle verification latency",
      "100+ automated regression test scenarios per release candidate",
      "1st Place Winner - Viasat IoT Global Hackathon (2019)",
      "Full-Time Campus SWE I Direct Hire Appointment (Jun 4, 2018)",
    ],
    recognition: [
      "1st Place Winner: Viasat IoT Global Hackathon (2019)",
      "Full-Time SWE I Direct Hire Appointment (Jun 4, 2018)",
    ],
    stackList: [
      "Python",
      "Flask",
      "React",
      "Jenkins",
      "Groovy",
      "Robot Framework",
      "MariaDB",
      "Linux",
    ],
    problemStatement:
      "Release engineers lacked centralized visibility into build health and test failure patterns across 50+ distributed Jenkins nodes, delaying weekly release sign-offs.",
    solutions: [
      {
        title: "Real-Time Telemetry Dashboard (PAT)",
        desc: "Built full-stack React and Flask dashboard polling Jenkins API webhooks to visualize live build pass rates and flaky test frequencies.",
      },
      {
        title: "Standardized Groovy Quality Gates",
        desc: "Implemented automated quality gates blocking merges if test coverage dropped or regressions were detected on critical paths.",
      },
    ],
  },
  {
    company: "Viasat Inc.",
    logo: "/img/companies/viasat.svg",
    role: "Software Engineer Intern (Full-Time Direct Hire Internship)",
    period: "Jan 2018 - May 2018",
    location: "Chennai, India",
    desc: "Architected and deployed 'CandEx 2.0', an automated enterprise recruitment and candidate evaluation platform adopted across Viasat HR and technical hiring teams with Sphinx full-text search across 10,000+ candidate profiles.",
    stack:
      "Python, Django, Angular, MongoDB, Sphinx Search Engine, Apache Solr, MariaDB, REST APIs",
    overview:
      "Undergraduate capstone internship with Viasat Inc. Built full-stack recruitment automation platform streamlining candidate ingestion, resume parsing, and interview scheduling. Recognized with formal Viasat Leadership Appreciation.",
    highlights: [
      {
        label: "Full-Text Search Engine",
        detail:
          "Integrated Sphinx Search Engine and Apache Solr with Python Django microservices, cutting query latency from 3.2s to <180ms across 10,000+ candidate profiles.",
      },
      {
        label: "Bulk Ingestion Pipeline",
        detail:
          "Built high-throughput bulk resume parsing workflows in Django, automating candidate ingestion and interview invitation dispatches.",
      },
      {
        label: "Relational Schema Optimization",
        detail:
          "Designed relational schemas and indexed queries in MariaDB, supporting concurrent multi-recruiter workflows with zero locking contention.",
      },
    ],
    metrics: [
      "Sub-second search (<180ms) across 10,000+ candidate resumes",
      "Formal Leadership Appreciation Award for CandEx 2.0 delivery",
      "Converted to Full-Time Software Engineer I Direct Hire upon graduation",
    ],
    recognition: ["Viasat Leadership Appreciation Award: CandEx 2.0 Platform"],
    stackList: [
      "Python",
      "Django",
      "Angular",
      "Sphinx",
      "MongoDB",
      "Apache Solr",
      "MariaDB",
      "REST APIs",
    ],
    problemStatement:
      "Recruiters faced multi-second query delays and manual data entry bottlenecks when searching through tens of thousands of candidate resumes for technical hiring.",
    solutions: [
      {
        title: "Sphinx Full-Text Indexing Engine",
        desc: "Configured inverted index with stemming and n-gram indexing in Sphinx, delivering sub-second keyword search across PDF/DOC resumes.",
      },
      {
        title: "Automated Ingestion Pipeline",
        desc: "Engineered background worker queue in Django processing incoming applicant archives and synchronizing status flags in real-time.",
      },
    ],
  },
];
