import { useState } from 'react'
import { uploadDocument } from '../api/rag'
import type { DocumentUploadResultDto } from '../types/api'

type Status = 'idle' | 'uploading' | 'success' | 'error'

export function useDocumentUpload() {
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<DocumentUploadResultDto | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function upload(file: File, bucketId?: string) {
    setStatus('uploading')
    setError(null)
    const res = await uploadDocument(file, bucketId)
    if (res.success && res.data) {
      setResult(res.data)
      setStatus('success')
    } else {
      setError(res.error ?? '업로드에 실패했습니다.')
      setStatus('error')
    }
  }

  return { status, result, error, upload }
}
