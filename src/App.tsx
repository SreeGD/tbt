import { HashRouter, Routes, Route } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext'
import { StreakProvider } from './context/StreakContext'
import { Navbar } from './components/Navbar'
import { Dashboard } from './pages/Dashboard'
import { TechniquePage } from './pages/TechniquePage'
import { ProgressPage } from './pages/ProgressPage'

export default function App() {
  return (
    <ProgressProvider>
      <StreakProvider>
        <HashRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/learn/:id" element={<TechniquePage />} />
            <Route path="/progress" element={<ProgressPage />} />
          </Routes>
        </HashRouter>
      </StreakProvider>
    </ProgressProvider>
  )
}
