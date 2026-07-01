# CLAUDE.md

이 파일은 이 저장소에서 작업할 때 Claude Code(claude.ai/code)가 참고할 가이드를 제공합니다.

## 개요

LLM 호출, RAG 파이프라인 구축, Storm OpenAPI 연동을 학습하기 위한 Spring AI 튜토리얼 프로젝트(Kotlin + Spring Boot)입니다. 저장소는 하나의 강의 코스처럼 구성되어 있으며, 각 챕터는 별도의 git 브랜치에 존재합니다.

- **언어**: Kotlin 1.9.25, Java 17 툴체인
- **프레임워크**: Spring Boot 3.4.4
- **Spring AI**: `1.0.0-M6` (마일스톤 릴리스 — API가 `1.0.0` GA와 다름)

## 명령어

```bash
./gradlew build          # 컴파일 + 테스트 실행
./gradlew bootRun        # 앱 실행 (http://localhost:8080)
./gradlew test           # 전체 테스트 실행
./gradlew test --tests "com.example.spring_ai_tutorial.SpringAiTutorialApplicationTests"   # 단일 테스트 클래스
```

- Swagger UI: http://localhost:8080/swagger-ui.html
- Windows에서는 `./gradlew` 대신 `gradlew.bat`을 사용합니다.

## 챕터 브랜치

강의 내용은 디렉토리가 아닌 브랜치로 나뉘어 있습니다. 챕터를 이동하려면 브랜치를 전환하세요 — `master`/`chapter2`가 현재 RAG 챕터입니다.

- `chapter1_exercise` / `chapter1_completed` — Spring AI LLM 호출
- `chapter2` — RAG 챗봇 (데이터 인덱싱, 검색 및 생성)
- `chapter3` — Storm OpenAPI 챗봇

특정 챕터의 코드에 대한 질문을 받으면, 먼저 어떤 브랜치가 체크아웃되어 있는지 확인하세요. 동일한 파일이라도 브랜치마다 내용이 크게 다릅니다.

## 아키텍처

표준 계층형 Spring 웹 흐름입니다: `ChatController` → `ChatService` → Spring AI 모델 클라이언트.

- **`config/OpenAiConfig`** — 주입된 API 키로 `OpenAiApi` 빈을 생성합니다. `OpenAiChatModel` 자체는 빈이 아니라 `ChatService` 내부에서 호출마다 생성됩니다.
- **`config/OpenApiConfig`** — springdoc/Swagger 메타데이터 빈입니다.
- **`service/ChatService`** — LLM 호출을 래핑합니다. `openAiChat`은 `withContext`를 통해 `Dispatchers.IO`에서 실행되며, `SystemMessage` + `UserMessage`와 `ChatOptions`(모델, temperature)로 `Prompt`를 생성하고, nullable `ChatResponse`를 반환합니다(예외 발생 시 throw하지 않고 `null` 반환). `OpenAiApi`와 `AnthropicApi` 둘 다 주입됩니다.
- **`controller/ChatController`** — `POST /api/v1/chat/query`, `suspend` 핸들러입니다. 입력값을 검증하고 고정된 시스템 프롬프트를 주입한 뒤 결과를 `ApiResponse` 형태로 감쌉니다.

엔드포인트는 `kotlinx-coroutines-reactor` 기반의 코루틴(`suspend`) 방식으로 동작합니다.

## 설정

API 키는 `application.properties`에서 환경 변수로 읽어옵니다:

```properties
spring.ai.openai.api.key=${OPENAI_API_KEY}
spring.ai.anthropic.api-key=${ANTHROPIC_API_KEY}
spring.ai.anthropic.chat.options.model=claude-sonnet-4-5
```

실행 전에 `OPENAI_API_KEY`(Anthropic 경로를 사용한다면 `ANTHROPIC_API_KEY`도)를 설정하세요. 참고: `OpenAiConfig`는 `openai.api-key` 프로퍼티를 통해 주입받는 반면, Spring AI 스타터는 `spring.ai.openai.api.key`를 읽습니다 — 키 연결 방식을 변경할 때 이 둘을 일치시켜야 합니다.

## 로깅

`io.github.oshai:kotlin-logging-jvm`을 사용합니다. `private val logger = KotlinLogging.logger {}`로 로거를 선언하고, 람다(`logger.info { "..." }`)를 통해 로그를 남깁니다. 이 코드베이스의 로그 메시지는 한국어로 작성됩니다.
