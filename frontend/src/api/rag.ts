import { postForm, postJson } from './client'
import type { DocumentUploadResultDto, QueryResponseDto } from '../types/api'

export function uploadDocument(file: File, bucketId?: string) {
  const formData = new FormData()
  formData.append('file', file)
  if (bucketId) {
    formData.append('bucketId', bucketId)
  }
  return postForm<DocumentUploadResultDto>('/api/v1/rag/documents', formData)
}

export function queryRag(query: string, bucketIds?: string[]) {
  return postJson<QueryResponseDto>('/api/v1/rag/query', { query, bucketIds })
}
