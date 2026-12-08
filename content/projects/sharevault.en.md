---
slug: sharevault
locale: en
order: 1
category: software
title: "How do you share a document without losing control of it?"
chapo: "A link that expires, caps its views and can be revoked, plus an access log you can prove hasn't been tampered with. A full-stack application running in production, from the database to continuous integration."
heroStats:
  - value: "230"
    label: "automated tests"
  - value: "1 / 10"
    label: "simultaneous downloads granted"
  - value: "16"
    label: "documented architecture decisions"
image: ./images/sharevault-links-journal.png
imageAlt: "ShareVault interface: a contract's share links with their status (revoked, active) and the access log, whose integrity is verified through a SHA-256 hash chain"
stack: ["Java 21", "Spring Boot 3.5", "Spring Security", "PostgreSQL 16", "Flyway", "Angular 22", "Docker", "GitHub Actions", "Testcontainers", "Playwright"]
links:
  github: "https://github.com/kayouba/sharevault"
  demo: "https://sharevault-9ea5.onrender.com"
methodTitle: "What the project implements"
methodSteps:
  - title: "Concurrency"
    text: "The view counter moves through a single conditional UPDATE, never SELECT then UPDATE. On a one-view link, 10 simultaneous downloads: exactly one is granted."
  - title: "Hash-chained log"
    text: "Each entry holds the SHA-256 hash of the previous one, under a PostgreSQL advisory lock. A trigger blocks UPDATE, DELETE and TRUNCATE; an endpoint reports the first break."
  - title: "Uniform response"
    text: "Unknown, revoked or expired link: same 404, same body. A test compares all three responses byte for byte."
  - title: "Isolated business logic"
    text: "AccessEvaluator depends on neither Spring Web nor JPA and takes an injected clock, so expiry edge cases are tested to the second."
  - title: "Blocking quality gates"
    text: "Checkstyle, an 80% JaCoCo threshold on the service layer, and Testcontainers integration tests against a real PostgreSQL."
  - title: "Shipping to production"
    text: "5 GitHub Actions jobs, multi-stage non-root Docker images, and a Render redeploy that only happens when everything is green."
figuresTitle: "The application"
figures:
  - image: ./images/sharevault-documents.png
    imageAlt: "A user's document list, with size, upload date and access to share links"
    caption: "The owner's workspace: upload PDFs, images, text or Word files (10 MB max), and manage each document's links. The interface itself is in French."
  - image: ./images/sharevault-public-page.png
    imageAlt: "Public page of a protected link: the visitor must enter the password before downloading"
    caption: "The recipient's view, no account needed: for a protected link, the file name isn't revealed until the password is entered. Every attempt is logged for the owner."
brief:
  - label: "Question"
    text: "How do you share a document by link and stay in control (expiry, quota, password, revocation), while proving who accessed it?"
  - label: "Scope"
    text: "A complete personal project: Spring Boot API, Angular front end, PostgreSQL, continuous integration and production deployment on Render and Neon."
  - label: "Approach"
    text: "Rules evaluated in a strict order, views consumed by a single atomic conditional UPDATE, access log chained with SHA-256."
  - label: "Result"
    text: "Live in production. 230 tests; out of 10 simultaneous downloads on a single-use link, exactly one is granted."
  - label: "Stated limit"
    text: "The chain proves the log is internally consistent, not that it is tamper-proof against someone controlling the whole database."
charts:
  - id: "sv-flow"
    section: "method"
    title: "The path of a public download"
    caption: "AccessEvaluator applies the rules in order and the first failure wins. It depends on neither Spring Web nor JPA and gets an injected clock, so expiry can be tested to the second."
  - id: "sv-sql"
    section: "method"
    title: "Check and consume in a single statement"
  - id: "sv-chain"
    section: "method"
    title: "A log that can't be silently rewritten"
    caption: "Each entry is appended under a PostgreSQL advisory lock, and a trigger forbids UPDATE, DELETE and TRUNCATE on the table. Each link has its own chain."
  - id: "sv-architecture"
    title: "Architecture"
    caption: "The architecture started by Docker Compose. Online, a variant fits Render's free tier: Spring Boot also serves the Angular front end, and files are stored in PostgreSQL."
  - id: "sv-tests"
    title: "Tests, layer by layer"
    caption: "Checkstyle and an 80% JaCoCo threshold on the service layer are blocking. Every push runs 5 GitHub Actions jobs, and Render only redeploys when everything is green."
resultsTitle: "What runs in production"
limits:
  - "The hash chain proves the log is internally consistent, not that it is tamper-proof against someone with full control of the database."
  - "The 80% coverage threshold applies to the service package, where the business logic lives, not to the whole project."
  - "Deliberate choices for a first version: a monolith rather than microservices, and files stored on disk rather than in object storage."
reproduce:
  commands: |
    git clone https://github.com/kayouba/sharevault.git
    cd sharevault
    cp .env.example .env   # replace every value with a random secret
    docker compose up --build
  note: "Requires Docker with Docker Compose. The app answers on http://localhost:8080, and the stack refuses to start if a secret is missing."
---

At Sopra Steria, my work was on a confidential client application: nothing I could show. I needed a full-stack project of my own, visible end to end, from the database schema all the way to production. ShareVault is that project.

On paper, it's simple: upload a document and share it with a link. The real difficulty lies elsewhere. What happens when that link must expire at a set time, work only twice, ask for a password, be revocable on the spot, and two people click at the same instant? The heart of the project isn't the upload. It's deciding, at the moment of the request, whether access is allowed, and proving the access log hasn't been altered.

Every access attempt, granted or refused, goes into a chained log: each entry holds the hash of the previous one, a PostgreSQL trigger forbids any modification, and the owner can verify the chain's integrity in one click. A limit stated openly in the docs: the chain proves the log's internal consistency, not that it's tamper-proof against someone in full control of the database.

Security lives in the details. A revoked, expired or non-existent link returns exactly the same response, down to the byte: someone guessing tokens can't tell whether they hit a link that once existed. IP addresses are never stored in clear, each file's type is checked against its binary signature, and a strict CSP blocks any external script.

The live demo comes pre-filled with four fictional accounts (a lawyer, an HR manager, a designer, a club treasurer), their documents and links in every possible state. The most telling scenario takes two windows. The owner creates a link limited to two views and protected by a password. The recipient mistypes the password, downloads, then uses up the quota. The owner extends the link, revokes it, then undoes the revocation. The log records every attempt.

The project runs in real production, at zero cost: Render for the app, Neon for PostgreSQL, UptimeRobot for monitoring. On a tenth of a CPU, Spring Boot took 5 min 30 to start; the C1 JIT, the serial GC and a CDS class cache brought that down to 1 min 30. Each of the 16 architecture choices is documented with its alternatives and its limits.
