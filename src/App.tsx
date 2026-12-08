import { useEffect } from 'preact/hooks'
import { radarStore } from './radarStore'
import { TopRadarHud } from './components/TopRadarHud'
import { RadarSidebar } from './components/RadarSidebar'

export function App() {
  useEffect(() => radarStore.start(), [])

  return (
    <>
      <TopRadarHud />
      <RadarSidebar />
    </>
  )
}
