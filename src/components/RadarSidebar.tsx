import { memo } from 'preact/compat'
import { radarStore } from '../radarStore'
import type { PlaneDto } from '../types'

interface PlaneRowProps {
  plane: PlaneDto
  isSelected: boolean
  isPinned: boolean
}

const PlaneRow = memo(function PlaneRow({ plane, isSelected, isPinned }: PlaneRowProps) {
  return (
    <li
      data-hex={plane.hex}
      class={`plane-item ${isSelected ? 'selected' : ''}`}
      onClick={() => radarStore.selectPlane(plane)}
    >
      <label class="pin-label" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          class="pin-checkbox"
          title="Track aircraft on map"
          checked={isPinned}
          onChange={() => radarStore.togglePin(plane.hex)}
        />
        <span>
          ✈ <strong>{plane.callsign}</strong>
        </span>
      </label>
      <span style={{ color: '#8b949e' }}>{plane.alt} ft</span>
    </li>
  )
})

export function RadarSidebar() {
  const collapsed = radarStore.isSidebarCollapsed.value
  const list = radarStore.filteredPlanes.value
  const pinnedSet = radarStore.pinnedHexes.value
  const selected = radarStore.selectedPlane.value
  const selectedHex = radarStore.selectedHex.value

  return (
    <aside class={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div class="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
          <strong style={{ fontSize: '13px' }}>
            {collapsed ? `Flights (${list.length})` : 'Tracked Flights'}
          </strong>
          {pinnedSet.size > 0 && (
            <span style={{ fontSize: '11px', color: '#f85149', fontWeight: '700' }}>
              ● {pinnedSet.size}
            </span>
          )}
        </div>

        <button
          type="button"
          class="btn-ghost"
          title={collapsed ? 'Expand list' : 'Collapse list'}
          onClick={radarStore.toggleSidebar}
        >
          {collapsed ? '▴' : '▾'}
        </button>
      </div>

      {!collapsed && (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <div class="search-row">
            <input
              type="text"
              class="search-box"
              placeholder="Search callsign..."
              value={radarStore.searchQuery.value}
              onInput={(e) => {
                radarStore.searchQuery.value = (e.target as HTMLInputElement).value
              }}
            />
            <button
              type="button"
              class={`filter-pill ${radarStore.showOnlyPinned.value ? 'active' : ''}`}
              title="Show only pinned flights"
              onClick={radarStore.toggleOnlyPinned}
            >
              ● {pinnedSet.size}
            </button>
          </div>

          {selected && (
            <div class="details-card">
              <div>
                FLIGHT: <strong>{selected.callsign}</strong>
              </div>
              <div>
                ROUTE: <span>{radarStore.routeInfo}</span>
              </div>
              <div>
                ALT: {String(selected.alt)} ft | GS: {String(selected.gs)} kt
              </div>
              <div>
                POS: {selected.lat.toFixed(3)}, {selected.lng.toFixed(3)}
              </div>
            </div>
          )}

          <ul class="plane-list">
            {list.map((p) => (
              <PlaneRow
                key={p.hex}
                plane={p}
                isSelected={selectedHex === p.hex}
                isPinned={pinnedSet.has(p.hex)}
              />
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
