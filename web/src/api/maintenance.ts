/** 维护窗口接口（v1.39.0）：admin 写，登录用户只读 */
import { request } from '@/api/http'
import type {
  MaintenanceSummary,
  MaintenanceSuppression,
  MaintenanceWindow,
  MaintenanceWindowCreateBody,
  MaintenanceWindowUpdateBody,
  PageResult,
} from '@/types'

export function fetchMaintenanceWindows(): Promise<MaintenanceWindow[]> {
  return request<MaintenanceWindow[]>('/api/maintenance/windows')
}

export function createMaintenanceWindow(
  body: MaintenanceWindowCreateBody,
): Promise<MaintenanceWindow> {
  return request<MaintenanceWindow>('/api/maintenance/windows', { method: 'POST', body })
}

/** 编辑未结束的维护窗口：只传需要修改的字段，已结束窗口服务端返回 400 */
export function updateMaintenanceWindow(
  windowId: string,
  body: MaintenanceWindowUpdateBody,
): Promise<MaintenanceWindow> {
  return request<MaintenanceWindow>(
    `/api/maintenance/windows/${encodeURIComponent(windowId)}`,
    { method: 'PATCH', body },
  )
}

export function endMaintenanceWindow(windowId: string): Promise<MaintenanceWindow> {
  return request<MaintenanceWindow>(`/api/maintenance/windows/${windowId}/end`, {
    method: 'POST',
  })
}

export function fetchMaintenanceSummaries(windowId: string): Promise<MaintenanceSummary[]> {
  return request<MaintenanceSummary[]>(`/api/maintenance/windows/${windowId}/summaries`)
}

export function fetchMaintenanceSuppressions(
  windowId: string,
  page = 1,
  pageSize = 20,
): Promise<PageResult<MaintenanceSuppression>> {
  return request<PageResult<MaintenanceSuppression>>(
    `/api/maintenance/windows/${windowId}/suppressions`,
    { params: { page, pageSize } },
  )
}
