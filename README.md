# Thanh Phúc Website Chatbot MVP Foundation

This repository now contains a working MVP foundation for a grounded website chatbot focused on Thanh Phúc product discovery and lead generation.

## Included in this foundation

- Product and FAQ seed data aligned with the PRD
- Deterministic category routing for Thanh Phúc product groups
- Intent handling for recommendation, comparison, pricing, catalog, company info, contact, and fallback flows
- Confidence-based responses with citations, CTAs, and suggested follow-up questions
- Prisma schema covering the core transactional and retrieval entities
- Runnable HTTP API for chat session, message, session lookup, and lead endpoints
- API contract draft for public chat and lead endpoints
- Automated tests for the key business rules and HTTP API flows

## Quick start

```bash
npm test
node scripts/demo-chat.mjs
npm run start:api
```

## Repository structure

- `packages/rag-core`: chat orchestration logic and seeded domain data
- `prisma/schema.prisma`: relational schema for MVP entities
- `apps/api/src/server.js`: runnable HTTP API for the public chatbot endpoints
- `apps/api/openapi.yaml`: API contract draft for the public chatbot endpoints
- `tests/chat-engine.test.js`: regression tests for recommendation, pricing, compare, and fallback flows
