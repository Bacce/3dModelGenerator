import { useModelParams } from './model/useModelParams'
import { ControlPanel } from './components/ControlPanel/ControlPanel'
import { Viewport } from './components/Viewport/Viewport'
import './App.css'

function App() {
  const params = useModelParams()

  return (
    <div className="app">
      <aside className="app__sidebar">
        <ControlPanel params={params} />
      </aside>
      <main className="app__viewport">
        <Viewport params={params.applied} />
      </main>
    </div>
  )
}

export default App
