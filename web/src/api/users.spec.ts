import { beforeEach, describe, expect, it, vi } from 'vitest'

/** 账号管理 API：强制下线的路径与无请求体的 POST 语义必须原样透传。 */

const { requestMock } = vi.hoisted(() => ({ requestMock: vi.fn() }))
vi.mock('@/api/http', () => ({ request: requestMock }))

import { revokeUserSessions, updateUser } from '@/api/users'
import type { SessionRevokeResult } from '@/types'

beforeEach(() => {
  requestMock.mockReset()
})

describe('账号管理 API', () => {
  it('强制下线对用户名做 URL 编码并以无请求体的 POST 调用', async () => {
    const result: SessionRevokeResult = { username: 'dev/user', revoked: 3 }
    requestMock.mockResolvedValue(result)

    const data = await revokeUserSessions('dev/user')

    expect(requestMock).toHaveBeenCalledWith('/api/users/dev%2Fuser/sessions/revoke', {
      method: 'POST',
    })
    expect(data.revoked).toBe(3)
  })

  it('更新账号沿用 PATCH 与原样入参', async () => {
    requestMock.mockResolvedValue({ username: 'operator', role: 'operator' })

    await updateUser('operator', { role: 'operator', active: false })

    expect(requestMock).toHaveBeenCalledWith('/api/users/operator', {
      method: 'PATCH',
      body: { role: 'operator', active: false },
    })
  })
})
