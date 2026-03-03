'use client'

import Link from 'next/link'
import Button from './shared/Button'

export default function Hero() {
  const handleScroll = () => {
    const articlesSection = document.getElementById('articles-section')
    if (articlesSection) {
      const yOffset = -20
      const y = articlesSection.getBoundingClientRect().top + window.pageYOffset + yOffset
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      })

      articlesSection.classList.add('highlight-section')
      setTimeout(() => {
        articlesSection.classList.remove('highlight-section')
      }, 2000)
    }
  }

  return (
    <div className="hero bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg mb-8">
      <div className="hero-content text-center py-16">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">Bienvenue sur Blog UI</h1>
          <p className="text-lg mb-8 text-gray-600">
            Découvrez les derniers articles sur le développement web, le design, 
            et les bonnes pratiques UI/UX. Un blog moderne construit avec Next.js et DaisyUI.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={handleScroll}>
              Commencer la lecture
            </Button>
            
            {/* Solution 1: Utiliser Link autour de Button */}
            <Link href="/create">
              <Button variant="outline" size="lg">
                Écrire un article
              </Button>
            </Link>
          </div>
          
          
            </div>
          </div>
        </div>
      
  )
}