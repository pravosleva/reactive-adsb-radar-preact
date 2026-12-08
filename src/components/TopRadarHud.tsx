import { radarStore } from '../radarStore'

export function TopRadarHud() {
  const collapsed = radarStore.isHudCollapsed.value
  const backoff = radarStore.backoffMs.value
  const paused = radarStore.isPaused.value

  return (
    <div class={`hud-top ${collapsed ? 'collapsed' : ''}`}>
      <div class="hud-header">
        <span>
          🛰️ <strong>ADS-B RADAR (PREACT)</strong>
        </span>
        {collapsed && (
          <span
            class={backoff > 0 ? 'badge-warn' : 'badge-live'}
            style={{ fontSize: '11px' }}
          >
            ({radarStore.planes.value.length})
          </span>
        )}
      </div>

      {!collapsed && (
        <div class="hud-metrics">
          <span class="hud-item">
            STATUS:{' '}
            <span class={backoff > 0 ? 'badge-warn' : 'badge-live'}>
              {radarStore.modeLabel}
            </span>
          </span>
          <span class="hud-item">
            AIRCRAFT: <strong>{radarStore.planes.value.length}</strong>
          </span>
          <span class="hud-item">TICK: #{radarStore.pollTick}</span>
        </div>
      )}

      <div class="hud-controls">
        {!collapsed && (
          <button
            type="button"
            class={paused ? 'paused' : ''}
            onClick={radarStore.togglePause}
          >
            {paused ? '▶ Resume' : '⏸ Pause'}
          </button>
        )}
        <button
          type="button"
          class="btn-ghost"
          title={collapsed ? 'Expand HUD' : 'Collapse HUD'}
          onClick={radarStore.toggleHud}
        >
          {collapsed ? '▾' : '▴'}
        </button>
      </div>
    </div>
  )
}