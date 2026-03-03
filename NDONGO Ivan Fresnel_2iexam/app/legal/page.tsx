import Link from 'next/link'

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* En-tête */}
      <div className="mb-10">
        <h1 className="text-3xl font-light tracking-tight mb-2">Mentions légales</h1>
        <div className="w-12 h-0.5 bg-gray-300"></div>
      </div>
      
      <div className="space-y-8">
        {/* Carte éditeur */}
        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
            1. Éditeur du site
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <span className="font-medium">Blog UI SAS</span><br />
              Au capital de 10 000 €<br />
              RCS Paris B 123 456 789<br />
              N° TVA : FR 12 345678901
            </p>
            <p className="pt-2 border-t border-gray-50">
              <span className="font-medium">Directeur :</span> Jean Dupont<br />
              <span className="font-medium">Email :</span> jean.dupont@blog-ui.com<br />
              <span className="font-medium">Tél :</span> 01 23 45 67 89
            </p>
          </div>
        </div>

        {/* Carte hébergement */}
        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
            2. Hébergement
          </h2>
          <p className="text-gray-700">
            <span className="font-medium">Vercel Inc.</span><br />
            340 S Lemon Ave #4133<br />
            Walnut, CA 91789<br />
            USA<br />
            <a 
              href="https://vercel.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              vercel.com ↗
            </a>
          </p>
        </div>

        {/* Cartes informations */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
              3. Propriété intellectuelle
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              L'ensemble du contenu de ce site est protégé par le droit d'auteur. 
              Toute reproduction sans autorisation est interdite.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
              4. Données personnelles
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Conformément au RGPD, vous disposez d'un droit d'accès et de suppression. 
              Contact : <span className="text-gray-800">privacy@blog-ui.com</span>
            </p>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
            5. Cookies
          </h2>
          <p className="text-sm text-gray-600">
            Ce site utilise des cookies techniques nécessaires à son fonctionnement.
          </p>
        </div>

        {/* Date mise à jour */}
        <div className="flex items-center gap-2 text-sm text-gray-400 pt-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Dernière mise à jour : 27 février 2026</span>
        </div>

        {/* Lien retour discret */}
        <div className="pt-6">
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  )
}