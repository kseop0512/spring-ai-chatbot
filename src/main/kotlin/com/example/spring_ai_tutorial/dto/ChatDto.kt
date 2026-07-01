package com.example.spring_ai_tutorial.dto

/**
 * 채팅 요청 본문
 */
data class ChatRequest(
    val query: String,
    val model: String = "gpt-3.5-turbo"
)

/**
 * 공통 API 응답 래퍼
 */
data class ApiResponse<T>(
    val success: Boolean,
    val data: T? = null,
    val error: String? = null,
    val errorCode: Int? = null
)