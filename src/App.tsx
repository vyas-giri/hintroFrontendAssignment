import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './routes/Dashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
