import { Routes, Route, Link } from 'react-router-dom'
import Home from '@/pages/Home'
import Boutique from '@/pages/Boutique'
import Portfolio from '@/pages/Portfolio'
import Blog from '@/pages/Blog'
import Contact from '@/pages/Contact'

function App() {
  return (
    <div className="min-h-screen bg-brand-white text-brand-black flex flex-col">
      {/* Universal Navbar */}
      <nav className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <Link to="/" className="text-2xl font-bold text-brand-blue-royal">Knitter’s 🇧🇯</Link>
        <div className="space-x-6 text-sm font-medium flex items-center">
          <Link to="/boutique" className="hover:text-brand-blue-sky transition-colors">Boutique</Link>
          <Link to="/portfolio" className="hover:text-brand-blue-sky transition-colors">Portfolio</Link>
          <Link to="/blog" className="hover:text-brand-blue-sky transition-colors">Blog</Link>
          <Link to="/contact">
            <button className="bg-brand-orange text-white px-4 py-2 rounded-full hover:brightness-110 transition-all font-semibold">
              Commander via WhatsApp
            </button>
          </Link>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <footer className="py-12 bg-gray-50 text-center border-t border-gray-200">
          <p className="text-gray-400 text-sm">© 2026 Knitter's 🇧🇯 - Artisanal & Moderne</p>
      </footer>
    </div>
  )
}

export default App
