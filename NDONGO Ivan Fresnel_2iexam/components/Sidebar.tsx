'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import ArticleList from '@/components/ArticleList'
import Sidebar from '@/components/Sidebar'
import { articles, categories } from '@/data/mockData'
import { Article } from '@/types/article'

export default function Home() {
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(articles)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false) // ← Ajouté

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      if (selectedCategory === 'all') {
        setFilteredArticles(articles)
      } else {
        setFilteredArticles(articles.filter(a => a.category === selectedCategory))
      }
      setIsLoading(false)
    }, 500)
  }, [selectedCategory])

  const totalReadTime = filteredArticles.reduce((acc, a) => acc + a.readTime, 0)
  const avgReadTime = filteredArticles.length > 0 
    ? Math.round(totalReadTime / filteredArticles.length) 
    : 0
  const popularCategories = categories.filter(c => c.count > 5).length

  return (
    <div>
      <Hero />
      
      <div className="flex flex-col md:flex-row gap-8 relative">
        {/* Bouton pour ouvrir la sidebar (visible sur mobile et desktop) */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed bottom-6 right-6 z-50 btn btn-primary btn-circle shadow-lg md:btn-md"
          aria-label="Ouvrir le menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
          </svg>
        </button>

        {/* Sidebar avec overlay */}
        <>
          {/* Overlay sombre quand la sidebar est ouverte */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity md:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          {/* Sidebar coulissante */}
          <div className={`
            fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 
            transform transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
            md:relative md:transform-none md:shadow-none md:w-64 md:translate-x-0 md:z-auto
          `}>
            {/* Bouton fermer (visible sur mobile) */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="absolute top-4 left-4 btn btn-sm btn-circle btn-ghost md:hidden"
            >
              ✕
            </button>

            {/* Contenu de la sidebar */}
            <div className="h-full overflow-y-auto p-6 pt-16 md:pt-6">
              <Sidebar 
                selectedCategory={selectedCategory}
                onCategoryChange={(category) => {
                  setSelectedCategory(category)
                  setIsSidebarOpen(false) // Ferme après sélection sur mobile
                }}
              />
            </div>
          </div>
        </>

        {/* Contenu principal */}
        <div className="flex-1">
          <div className="mb-8">
            {/* Stats cards */}
            <div className="stats shadow w-full bg-base-100 mb-6">
              <div className="stat">
                <div className="stat-figure text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <div className="stat-title">Articles disponibles</div>
                <div className="stat-value text-primary">{filteredArticles.length}</div>
                <div className="stat-desc">{filteredArticles.length - articles.length} nouveaux cette semaine</div>
              </div>
              
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
                  </svg>
                </div>
                <div className="stat-title">Catégories</div>
                <div className="stat-value text-secondary">{categories.length}</div>
                <div className="stat-desc">↗︎ {popularCategories} populaires</div>
              </div>

              <div className="stat">
                <div className="stat-figure text-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div className="stat-title">Temps de lecture</div>
                <div className="stat-value text-accent">{avgReadTime} min</div>
                <div className="stat-desc">moyenne par article</div>
              </div>
            </div>

            {/* En-tête de section avec ID pour le scroll */}
            <div id="articles-section" className="scroll-mt-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  {selectedCategory === 'all' ? (
                    <>📚 Notre bibliothèque</>
                  ) : (
                    <>🏷️ {selectedCategory}</>
                  )}
                </h2>
                
                <div className="text-sm breadcrumbs">
                  <ul>
                    <li>
                      <button 
                        onClick={() => setSelectedCategory('all')} 
                        className="cursor-pointer hover:text-primary"
                      >
                        Accueil
                      </button>
                    </li>
                    {selectedCategory !== 'all' && <li>{selectedCategory}</li>}
                  </ul>
                </div>
              </div>
            </div>

            {selectedCategory !== 'all' && filteredArticles.length > 0 && (
              <div className="alert alert-info shadow-lg mb-4">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current flex-shrink-0 w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>
                    <strong>{filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''}</strong> trouvé{filteredArticles.length > 1 ? 's' : ''} dans la catégorie <strong>{selectedCategory}</strong>
                  </span>
                </div>
              </div>
            )}

            {selectedCategory !== 'all' && filteredArticles.length === 0 && (
              <div className="alert alert-warning shadow-lg mb-4">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Aucun article dans la catégorie <strong>{selectedCategory}</strong> pour le moment</span>
                </div>
              </div>
            )}
          </div>

          <ArticleList articles={filteredArticles} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}