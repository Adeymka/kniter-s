import { Link } from 'react-router-dom'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export default function Home() {
  const { settings, loading } = useSiteSettings()

  return (
    <div className="bg-brand-white text-brand-black">
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Style Test Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="text-brand-blue-sky font-bold tracking-widest uppercase text-xs">
            {loading ? 'Chargement...' : (settings.site_name || 'Knitter’s 🇧🇯')}
          </span>
          <h2 className="text-5xl font-extrabold mt-2 text-brand-blue-royal">
            {loading ? '...' : (settings.hero_title || "L'Art du Crochet Béninois")}
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg">
            {loading ? '...' : (settings.hero_subtitle || "Découvrez une collection unique de vêtements et accessoires faits main.")}
          </p>
          <div className="mt-8 flex justify-center gap-4">
             <Link to="/boutique" className="bg-brand-blue-royal text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-brand-blue-royal/40 transition-all">
                Voir la Boutique
             </Link>
             <Link to="/portfolio" className="bg-white border-2 border-brand-blue-royal text-brand-blue-royal px-8 py-4 rounded-full font-bold hover:bg-brand-blue-royal hover:text-white transition-all">
                Notre Portfolio
             </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <section className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 bg-brand-blue-royal/5 rounded-3xl border border-brand-blue-royal/10 group hover:bg-brand-blue-royal transition-all duration-300">
             <div className="w-12 h-12 bg-brand-blue-royal rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-brand-blue-royal transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
             </div>
             <h3 className="font-bold text-xl mb-3 group-hover:text-white transition-colors">Boutique en Ligne</h3>
             <p className="text-gray-600 group-hover:text-white/80 transition-colors">Explorez nos créations prêtes à porter et nos accessoires de mode.</p>
          </div>
          
          <div className="p-8 bg-brand-orange/5 rounded-3xl border border-brand-orange/10 group hover:bg-brand-orange transition-all duration-300">
             <div className="w-12 h-12 bg-brand-orange rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-brand-orange transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
             </div>
             <h3 className="font-bold text-xl mb-3 group-hover:text-white transition-colors">Commande Directe</h3>
             <p className="text-gray-600 group-hover:text-white/80 transition-colors">Un coup de cœur ? Commandez directement via WhatsApp en un clic.</p>
          </div>

          <div className="p-8 bg-brand-blue-sky/5 rounded-3xl border border-brand-blue-sky/10 group hover:bg-brand-blue-sky transition-all duration-300">
             <div className="w-12 h-12 bg-brand-blue-sky rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-brand-blue-sky transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
             </div>
             <h3 className="font-bold text-xl mb-3 group-hover:text-white transition-colors">Blog & Tutos</h3>
             <p className="text-gray-600 group-hover:text-white/80 transition-colors">Apprenez le crochet avec nos conseils et tutoriels gratuits.</p>
          </div>
        </section>
      </main>
    </div>
  )
}
