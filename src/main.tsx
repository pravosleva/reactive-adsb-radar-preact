import 'leaflet/dist/leaflet.css'
import './styles.css'
import { render } from 'preact'
import { App } from './App'

const container = document.getElementById('radar-app')
if (container) {
  render(<App />, container)
}
