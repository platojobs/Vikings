import 'package:flutter/material.dart';

import '../models/mobile_api_models.dart';
import 'app_feedback.dart';

/// 维护窗口最小可见性提示（v1.43.0）。
///
/// 窗口内命中的告警在网关侧被抑制，端上只会看到「告警变少」；这里用一行
/// 只读提示说明：当前是否有活动窗口、命中范围、何时结束/下次何时开始。
/// 不做配置入口，创建/修改仍在 Web 后台。
class MaintenanceWindowBanner extends StatelessWidget {
  const MaintenanceWindowBanner({super.key, required this.windows});

  final List<MaintenanceWindowInfo> windows;

  MaintenanceWindowInfo? get _active {
    for (final window in windows) {
      if (window.active) {
        return window;
      }
    }
    return null;
  }

  MaintenanceWindowInfo? get _next {
    MaintenanceWindowInfo? candidate;
    for (final window in windows) {
      final start = window.nextStart;
      if (start == null) {
        continue;
      }
      if (candidate == null || start.isBefore(candidate.nextStart!)) {
        candidate = window;
      }
    }
    return candidate;
  }

  @override
  Widget build(BuildContext context) {
    final active = _active;
    if (active != null) {
      final end = active.currentEnd;
      return AppInlineMessage(
        key: const ValueKey('maintenance-window-banner'),
        kind: FeedbackKind.warning,
        message:
            '维护窗口进行中：${active.name}（${active.scopeLabel}）'
            '${end == null ? '' : '，至 ${_formatTime(end)}'}。'
            '窗口内命中的告警已被抑制，不会进入列表与统计。',
      );
    }
    final next = _next;
    if (next == null) {
      return const SizedBox.shrink();
    }
    return AppInlineMessage(
      key: const ValueKey('maintenance-window-banner'),
      kind: FeedbackKind.info,
      message:
          '维护窗口：当前无活动窗口。下一次「${next.name}」'
          '（${next.scopeLabel}）将于 ${_formatTime(next.nextStart!)} 开始。',
    );
  }

  String _formatTime(DateTime time) {
    final local = time.toLocal();
    String two(int value) => value.toString().padLeft(2, '0');
    return '${two(local.month)}-${two(local.day)} '
        '${two(local.hour)}:${two(local.minute)}';
  }
}
