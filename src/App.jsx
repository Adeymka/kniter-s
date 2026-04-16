import { useState } from 'react'

function App() {
  return (
    <div className="min-h-screen bg-brand-white text-brand-black">
      {/* Navbar mockup */}
      <nav className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-brand-blue-royal">Knitter’s 🇧🇯</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#" className="hover:text-brand-blue-sky transition-colors">Boutique</a>
          <a href="#" className="hover:text-brand-blue-sky transition-colors">Portfolio</a>
          <a href="#" className="hover:text-brand-blue-sky transition-colors">Blog</a>
          <button className="bg-brand-orange text-white px-4 py-2 rounded-full hover:brightness-110 transition-all font-semibold">
            Contact WhatsApp
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Style Test Header */}
        <div className="text-center mb-16">
          <span className="text-brand-blue-sky font-bold tracking-widest uppercase text-xs">Test de style</span>
          <h2 className="text-4xl font-extrabold mt-2">Identité Visuelle Knitter’s</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Voici un aperçu des couleurs et des composants configurés pour la plateforme.
          </p>
        </div>

        {/* Color Palette Card */}
        <section className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="p-4 rounded-2xl shadow-sm border border-gray-50">
            <div className="h-24 bg-brand-blue-royal rounded-xl mb-3"></div>
            <p className="font-bold text-sm">Bleu Roi</p>
            <p className="text-xs text-gray-400">#0047AB (Principal)</p>
          </div>
          <div className="p-4 rounded-2xl shadow-sm border border-gray-50">
            <div className="h-24 bg-brand-blue-sky rounded-xl mb-3"></div>
            <p className="font-bold text-sm">Bleu Ciel</p>
            <p className="text-xs text-gray-400">#87CEEB (Hover/Sec)</p>
          </div>
          <div className="p-4 rounded-2xl shadow-sm border border-gray-50">
            <div className="h-24 bg-brand-orange rounded-xl mb-3"></div>
            <p className="font-bold text-sm">Orange</p>
            <p className="text-xs text-gray-400">#FF8C00 (CTA)</p>
          </div>
          <div className="p-4 rounded-2xl shadow-sm border border-gray-50">
            <div className="h-24 bg-brand-black rounded-xl mb-3"></div>
            <p className="font-bold text-sm">Noir</p>
            <p className="text-xs text-gray-400">#000000 (Texte)</p>
          </div>
        </section>

        {/* UI Elements Section */}
        <section className="grid md:grid-cols-2 gap-12">
          {/* Typography */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b pb-2">Typographie & Titres</h3>
            <h1 className="text-5xl font-extrabold text-brand-blue-royal underline decoration-brand-orange">Titre Niveau 1</h1>
            <h2 className="text-3xl font-bold">Titre Niveau 2</h2>
            <p className="text-gray-600 leading-relaxed">
              Le crochet est un art ancestral qui allie patience et créativité. 
              Chez <span className="font-bold text-brand-blue-royal">Knitter's</span>, 
              chaque maille est une histoire.
            </p>
          </div>

          {/* Buttons & Cards */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b pb-2">Boutons & Actions</h3>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-blue-royal text-white px-6 py-3 rounded-lg shadow-lg shadow-brand-blue-royal/30 font-bold hover:-translate-y-1 transition-transform">
                Bouton Royal
              </button>
              <button className="bg-brand-orange text-white px-6 py-3 rounded-lg shadow-lg shadow-brand-orange/30 font-bold hover:-translate-y-1 transition-transform">
                Bouton Orange
              </button>
              <button className="border-2 border-brand-blue-sky text-brand-blue-sky px-6 py-3 rounded-lg font-bold hover:bg-brand-blue-sky hover:text-white transition-all">
                Outline Sky
              </button>
            </div>

            {/* Product Card Mockup */}
            <div className="mt-8 p-4 border border-gray-100 rounded-2xl max-w-xs group hover:shadow-xl transition-shadow">
               <div className="aspect-square bg-gray-100 rounded-xl mb-4 overflow-hidden relative">
                  <span className="absolute top-2 right-2 bg-brand-blue-royal text-white text-[10px] font-bold px-2 py-1 rounded">PROMO</span>
               </div>
               <p className="text-[10px] text-brand-blue-sky font-bold uppercase">Vêtements</p>
               <h4 className="font-bold text-lg">Haut Crochet Été</h4>
               <div className="flex justify-between items-center mt-2">
                  <p className="text-brand-orange font-bold text-xl">15.000 FCFA</p>
                  <button className="bg-brand-blue-royal text-white p-2 rounded-full hover:bg-brand-orange transition-colors">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                  </button>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-12 bg-gray-50 text-center border-t border-gray-200">
          <p className="text-gray-400 text-sm">© 2026 Knitter's 🇧🇯 - Artisanal & Moderne</p>
      </footer>
    </div>
  )
}

export default App
