import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Detalle from './pages/Detalle'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pelicula/:id" element={<Detalle />} />
    </Routes>
  )
}

export default App
