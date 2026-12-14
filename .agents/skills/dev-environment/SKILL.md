---
name: dev-environment
description: >-
  Use this skill to start, restart, verify, or troubleshoot the local Docker Compose
  development environment, services, and container logs.
---

# Local Development Environment Runbook

## 1. Environment Verification
- Ensure `.env` exists if local overrides are needed; copy `.env.example` to `.env` when present.

## 2. Start Services
- Build and spin up: `docker compose up -d --build`
- Verify running containers: `docker compose ps`

## 3. Logs and Health Check
- Inspect logs: `docker compose logs -f web`
- Verify app responsiveness at `http://localhost:3000`.
