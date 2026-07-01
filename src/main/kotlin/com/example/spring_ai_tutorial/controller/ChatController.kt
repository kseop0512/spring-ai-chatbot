package com.example.spring_ai_tutorial.controller

import com.example.spring_ai_tutorial.dto.ApiResponse
import com.example.spring_ai_tutorial.dto.ChatRequest
import com.example.spring_ai_tutorial.service.ChatService
import io.github.oshai.kotlinlogging.KotlinLogging
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.Parameter
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.http.ResponseEntity.*
import org.springframework.web.client.HttpStatusCodeException
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

import org.springframework.web.bind.annotation.*


@RestController
@RequestMapping("/api/v1/chat")
@Tag(name = "Chat API", description = "OpenAI API를 통한 채팅 기능")
class ChatController(
    private val chatService: ChatService
) {
    private val logger = KotlinLogging.logger {}
    @PostMapping("/query")
    suspend fun sendMessage(
        @Parameter(description = "채팅 요청 혜택", required = true)
        @RequestBody request: ChatRequest
    ): ResponseEntity<ApiResponse<Map<String, Any>>> {
        logger.info { "Chat API 요청 받음: model=${request.model}" }

        // 유효성 검사
        if (request.query.isBlank()) {
            logger.warn {"빈 정의가 요청됨"}
            return badRequest().body(
                ApiResponse(success = false, error = "질의가 비어있습니다.")
            )
        }

        return try {
            // 시스템 프롬프트 지정
            val systemMessage = "you are a helpful AI assistant."

            // AI 응답 생성
            val response = chatService.openAiChat(
                userInput = request.query,
                systemMessage = systemMessage,
                model = request.model
            )
            logger.debug { "LLM 응답 생성: $response" }

            response?.let { chatResponse ->
                ok(
                    ApiResponse(
                        success = true,
                        data = mapOf("answer" to chatResponse.result.output.text)
                    )
                )
            } ?: run {
                logger.error { "LLM 응답 생성 실패" }
                status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                    ApiResponse(
                        success = false,
                        error = "LLM 응답 생성 중 오류 발생"
                    )
                )
            }

        } catch (e: Exception) {
            val code = extractStatusCode(e)
            logger.error(e) { "Chat API 처리 중 오류 발생 (code=$code): ${e.message}" }
            status(code ?: HttpStatus.INTERNAL_SERVER_ERROR.value()).body(
                ApiResponse(
                    success = false,
                    error = "OpenAI 호출 오류: ${e.message}",
                    errorCode = code
                )
            )
        }
    }

    /**
     * 예외 cause 체인을 훑어 HTTP 상태 코드를 추출한다.
     * - HttpStatusCodeException: statusCode 필드에서 직접 추출
     * - Spring AI의 TransientAiException/NonTransientAiException: 상태 코드를 필드가 아닌
     *   메시지("<코드> - <body>", 예: "429 - {...}")에 담으므로 선두 코드를 파싱
     */
    private fun extractStatusCode(e: Throwable): Int? {
        val aiMessageCode = Regex("""^\s*(\d{3})\s*-\s""")
        var cur: Throwable? = e
        while (cur != null) {
            if (cur is HttpStatusCodeException) return cur.statusCode.value()
            cur.message?.let { msg ->
                aiMessageCode.find(msg)?.let { return it.groupValues[1].toInt() }
            }
            cur = cur.cause
        }
        return null
    }
//    @Operation(
//        summary = "LLM 채팅 메시지 전송",
//        description = "사용자의 메시지를 받아 OpenAI API를 통해 응답을 생성합니다."
//    )




}