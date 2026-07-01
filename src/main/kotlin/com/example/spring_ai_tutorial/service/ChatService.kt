package com.example.spring_ai_tutorial.service

import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.springframework.ai.anthropic.api.AnthropicApi
import org.springframework.ai.chat.messages.SystemMessage
import org.springframework.ai.chat.messages.UserMessage
import org.springframework.ai.chat.model.ChatResponse
import org.springframework.ai.chat.prompt.ChatOptions
import org.springframework.ai.chat.prompt.Prompt
import org.springframework.ai.openai.OpenAiChatModel
import org.springframework.ai.openai.api.OpenAiApi
import org.springframework.stereotype.Service

@Service
class ChatService(
    private val openAiApi: OpenAiApi,
    private val anthropicApi: AnthropicApi
) {
    private val logger = KotlinLogging.logger {}
    suspend fun openAiChat(
        userInput: String,
        systemMessage: String,
        model: String = "gpt-3.5-turbo"
    ): ChatResponse? = withContext(Dispatchers.IO) {
        logger.debug { "OpenAI 챗 호출 시작 - 모델: $model" }
        try {
            // 메시지 구성
            val message = listOf(
                SystemMessage(systemMessage),
                UserMessage(userInput)
            )
            // 챗 옵션 설정
            val chatOptions = ChatOptions.builder()
                .model(model)
                .temperature(0.7)
                .build()

            // 프롬프트 생성
            val prompt = Prompt(message, chatOptions)

            // 모델 생성 및 호출
            val chatModel = OpenAiChatModel.builder()
                .openAiApi(openAiApi)
                .build()

            return@withContext chatModel.call(prompt)
        } catch (e: Exception) {
            logger.error(e) { "OpenAI 호출 중 오류 발생: ${e.message}" }
            throw e
        }
    }
}
