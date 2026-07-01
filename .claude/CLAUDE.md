# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Spring AI tutorial project (Kotlin + Spring Boot) for learning to call LLMs, build a RAG pipeline, and integrate the Storm OpenAPI. The repo is organized as a course: each chapter lives on its own git branch.

- **Language**: Kotlin 1.9.25, Java 17 toolchain
- **Framework**: Spring Boot 3.4.4
- **Spring AI**: `1.0.0-M6` (milestone release — APIs differ from `1.0.0` GA)

## Commands

```bash
./gradlew build          # compile + run tests
./gradlew bootRun        # run the app (http://localhost:8080)
./gradlew test           # run all tests
./gradlew test --tests "com.example.spring_ai_tutorial.SpringAiTutorialApplicationTests"   # single test class
```

- Swagger UI: http://localhost:8080/swagger-ui.html
- On Windows use `gradlew.bat` instead of `./gradlew`.

## Chapter branches

Course content is split across branches, not directories. Switch branches to move between chapters — `master`/`chapter2` is the current RAG chapter.

- `chapter1_exercise` / `chapter1_completed` — Spring AI LLM calls
- `chapter2` — RAG chatbot (data indexing, retrieval & generation)
- `chapter3` — Storm OpenAPI chatbot

When asked about a chapter's code, confirm which branch is checked out first; the same files differ significantly between branches.

## Architecture

Standard layered Spring web flow: `ChatController` → `ChatService` → Spring AI model clients.

- **`config/OpenAiConfig`** — builds the `OpenAiApi` bean from an injected API key. The `OpenAiChatModel` itself is constructed per-call inside `ChatService`, not as a bean.
- **`config/OpenApiConfig`** — springdoc/Swagger metadata bean.
- **`service/ChatService`** — wraps LLM calls. `openAiChat` runs on `Dispatchers.IO` via `withContext`, builds a `Prompt` from `SystemMessage` + `UserMessage` with `ChatOptions` (model, temperature), and returns a nullable `ChatResponse` (returns `null` on exception rather than throwing). Both `OpenAiApi` and `AnthropicApi` are injected.
- **`controller/ChatController`** — `POST /api/v1/chat/query`, `suspend` handler. Validates input, injects a fixed system prompt, and wraps results in an `ApiResponse` envelope.

Endpoints are coroutine-based (`suspend`), backed by `kotlinx-coroutines-reactor`.

## Configuration

API keys are read from environment variables in `application.properties`:

```properties
spring.ai.openai.api.key=${OPENAI_API_KEY}
spring.ai.anthropic.api-key=${ANTHROPIC_API_KEY}
spring.ai.anthropic.chat.options.model=claude-sonnet-4-5
```

Set `OPENAI_API_KEY` (and `ANTHROPIC_API_KEY` for the Anthropic path) before running. Note: `OpenAiConfig` injects via the `openai.api-key` property, while the Spring AI starter reads `spring.ai.openai.api.key` — keep these aligned when changing key wiring.

## Logging

Uses `io.github.oshai:kotlin-logging-jvm`. Declare loggers with `private val logger = KotlinLogging.logger {}` and log via lambdas (`logger.info { "..." }`). Log messages in this codebase are written in Korean.