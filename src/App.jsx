import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './components/pages/HomePage'
import AboutPage from './components/pages/AboutPage'
import ProgramsPage from './components/pages/ProgramsPage'
import AdmissionsPage from './components/pages/AdmissionsPage'
import ContactPage from './components/pages/ContactPage'
import { navLinks } from './data/siteContent'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell bg-slate-50 text-slate-950">
        <Navbar links={navLinks} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
