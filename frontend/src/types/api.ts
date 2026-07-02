export interface ApiResponseDto<T> {
  success: boolean
  data: T | null
  error: string | null
}

export interface DocumentUploadResultDto {
  documentId: string
  message: string
}

export interface QueryRequestDto {
  query: string
  bucketIds?: string[]
}

export interface DocumentResponseDto {
  id: string
  content: string
  metadata: Record<string, unknown>
}

export interface QueryResponseDto {
  query: string
  answer: string
  relevantDocuments: DocumentResponseDto[]
}
