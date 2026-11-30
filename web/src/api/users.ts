/** 账号管理接口（仅管理员可调用） */

import { request } from '@/api/http'
import type {
  AppUser,
  SessionRevokeResult,
  UserCreateBody,
  UserUpdateBody,
} from '@/types'

export function fetchUsers(): Promise<AppUser[]> {
  return request<AppUser[]>('/api/users')
}

export function createUser(body: UserCreateBody): Promise<AppUser> {
  return request<AppUser>('/api/users', { method: 'POST', body })
}

export function updateUser(username: string, body: UserUpdateBody): Promise<AppUser> {
  return request<AppUser>(`/api/users/${encodeURIComponent(username)}`, {
    method: 'PATCH',
    body,
  })
}

export function deleteUser(username: string): Promise<{ deleted: string }> {
  return request<{ deleted: string }>(`/api/users/${encodeURIComponent(username)}`, {
    method: 'DELETE',
  })
}

/** 管理员强制下线：吊销该用户全部 refresh，已签发的 access 到期前仍有效 */
export function revokeUserSessions(username: string): Promise<SessionRevokeResult> {
  return request<SessionRevokeResult>(
    `/api/users/${encodeURIComponent(username)}/sessions/revoke`,
    { method: 'POST' },
  )
}
