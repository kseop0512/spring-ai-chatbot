import type { ApiResponseDto } from '../types/api'

async function parseResponse<T>(res: Response): Promise<ApiResponseDto<T>> {
  const body = (await res.json()) as ApiResponseDto<T>
  if (!res.ok && !body.error) {
    return { success: false, data: null, error: `요청이 실패했습니다 (HTTP ${res.status})` }
  }
  return body
}

export async function postJson<T>(url: string, body: unknown): Promise<ApiResponseDto<T>> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return parseResponse<T>(res)
}

export async function postForm<T>(url: string, formData: FormData): Promise<ApiResponseDto<T>> {
  const res = await fetch(url, {
    method: 'POST',
    body: formData,
  })
  return parseResponse<T>(res)
}
