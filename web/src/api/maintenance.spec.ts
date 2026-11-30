import { beforeEach, describe, expect, it, vi } from 'vitest'

/** 维护窗口 API：编辑必须走 PATCH，窗口 ID 做 URL 编码，字段原样透传。 */

const { requestMock } = vi.hoisted(() => ({ requestMock: vi.fn() }))
vi.mock('@/api/http', () => ({ request: requestMock }))

import {
  createMaintenanceWindow,
  endMaintenanceWindow,
  updateMaintenanceWindow,
} from '@/api/maintenance'
import type { MaintenanceWindow, MaintenanceWindowUpdateBody } from '@/types'

const window: MaintenanceWindow = {
  window_id: 'mw/0001',
  name: '割接',
  reason: '机房搬迁',
  scope: null,
  mode: 'once',
  starts_at: '2026-12-05T02:00:00Z',
  ends_at: '2026-12-05T04:00:00Z',
  recurrence: null,
  status: 'scheduled',
  active: false,
  created_by: 'admin',
  created_at: '2026-12-01T00:00:00Z',
  updated_at: '2026-12-01T00:00:00Z',
}

beforeEach(() => {
  requestMock.mockReset()
})

describe('维护窗口 API', () => {
  it('编辑使用 PATCH，窗口 ID 做 URL 编码并透传可选字段', async () => {
    requestMock.mockResolvedValue(window)
    const body: MaintenanceWindowUpdateBody = {
      name: '割接（调整）',
      reason: '',
      mode: 'once',
      starts_at: '2026-12-06T02:00:00.000Z',
      ends_at: '2026-12-06T04:00:00.000Z',
    }

    await updateMaintenanceWindow('mw/0001', body)

    expect(requestMock).toHaveBeenCalledWith('/api/maintenance/windows/mw%2F0001', {
      method: 'PATCH',
      body,
    })
  })

  it('创建与提前结束仍分别使用 POST 与 /end', async () => {
    requestMock.mockResolvedValue(window)
    await createMaintenanceWindow({ name: '割接', mode: 'once' })
    expect(requestMock).toHaveBeenCalledWith('/api/maintenance/windows', {
      method: 'POST',
      body: { name: '割接', mode: 'once' },
    })

    await endMaintenanceWindow('mw-1')
    expect(requestMock).toHaveBeenCalledWith('/api/maintenance/windows/mw-1/end', {
      method: 'POST',
    })
  })
})
