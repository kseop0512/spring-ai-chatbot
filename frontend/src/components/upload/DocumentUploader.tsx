import { useRef, useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { useDocumentUpload } from '../../hooks/useDocumentUpload'

export function DocumentUploader() {
  const [file, setFile] = useState<File | null>(null)
  const [bucketId, setBucketId] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { status, result, error, upload } = useDocumentUpload()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return
    await upload(file, bucketId.trim() || undefined)
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">문서 업로드</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-600">파일 (PDF 권장)</label>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-600">버킷 ID (선택, 미입력 시 기본 버킷)</label>
          <input
            type="text"
            value={bucketId}
            onChange={(e) => setBucketId(e.target.value)}
            placeholder="bucket-id"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={!file || status === 'uploading'}
          className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <UploadCloud size={16} />
          {status === 'uploading' ? '업로드 중...' : '업로드'}
        </button>
      </form>

      {status === 'success' && result && (
        <div className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
          {result.message} (documentId: {result.documentId})
        </div>
      )}
      {status === 'error' && error && (
        <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}
    </div>
  )
}
