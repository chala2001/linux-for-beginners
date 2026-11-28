import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Basics from './pages/Basics'
import Labs from './pages/Labs'
import LabPage from './pages/LabPage'
import Cheatsheet from './pages/Cheatsheet'
import Instructor from './pages/Instructor'
import NotFound from './pages/NotFound'
import Exam from './pages/Exam'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="basics" element={<Basics />} />
          <Route path="labs" element={<Labs />} />
          <Route path="labs/:slug" element={<LabPage />} />
          <Route path="exam" element={<Exam />} />
          <Route path="cheatsheet" element={<Cheatsheet />} />
          <Route path="instructor" element={<Instructor />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
