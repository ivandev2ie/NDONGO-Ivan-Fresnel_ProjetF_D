import Link from 'next/link'

export default function AProposPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* En-tête minimal */}
      <div className="mb-12">
        <h1 className="text-4xl font-light tracking-tight mb-2">À propos</h1>
        <p className="text-gray-500 text-sm uppercase tracking-wider">Qui sommes-nous ?</p>
      </div>
      
      {/* Citation/Phrase d'accroche */}
      <div className="border-l-4 border-primary pl-6 italic text-gray-700 text-lg mb-12">
        Blog UI est né d'une passion pour le partage de connaissances techniques.
      </div>

      {/* Mission - Texte simple */}
      <div className="mb-12">
        <h2 className="text-lg font-medium mb-3">Notre mission</h2>
        <p className="text-gray-600 leading-relaxed">
          Créer un espace d'apprentissage accessible où développeurs et designers 
          peuvent partager leurs expériences et connaissances.
        </p>
      </div>

      {/* Technologies - Liste simple */}
      <div className="mb-12">
        <h2 className="text-lg font-medium mb-3">Technologies</h2>
        <ul className="space-y-2 text-gray-600">
          <li>• Next.js 16 — Framework React moderne</li>
          <li>• TypeScript — Typage statique</li>
          <li>• Tailwind CSS — Stylisation utilitaire</li>
          <li>• DaisyUI — Composants accessibles</li>
        </ul>
      </div>

      {/* Équipe - Profils minimalistes */}
      <div className="mb-12">
        <h2 className="text-lg font-medium mb-4">Équipe</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
              JD
            </div>
            <div>
              <p className="font-medium">Jean Dupont</p>
              <p className="text-sm text-gray-500">Développeur</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
              MM
            </div>
            <div>
              <p className="font-medium">Marie Martin</p>
              <p className="text-sm text-gray-500">Designer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lien contact discret */}
      <div className="pt-8 border-t border-gray-200">
        <Link href="/contact" className="text-sm text-gray-500 hover:text-primary transition-colors">
          Contact →
        </Link>
      </div>
    </div>
  )
}