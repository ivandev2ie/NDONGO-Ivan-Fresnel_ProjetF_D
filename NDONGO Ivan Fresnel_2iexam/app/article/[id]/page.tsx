'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { articles, comments } from '@/data/mockData'
import { Article } from '@/types/article'
import Badge from '@/components/shared/Badge'
import CommentSection from '@/components/CommentSection'

export default function ArticlePage() {
  const params = useParams()
  const [article, setArticle] = useState<Article | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      const id = parseInt(params.id as string)
      const found = articles.find(a => a.id === id)
      setArticle(found || null)
      setIsLoading(false)
    }, 300)
  }, [params.id])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Article non trouvé</h2>
        <p className="mb-6">Désolé, l'article que vous recherchez n'existe pas.</p>
        <Link href="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    )
  }

  const articleComments = comments.filter(c => c.articleId === article.id)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Image de couverture */}
      <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-6">
        <img 
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Catégorie et temps de lecture */}
      <div className="flex items-center gap-4 mb-4">
        <Badge variant="primary">{article.category}</Badge>
        <span className="text-sm text-gray-500">
          {article.readTime} min de lecture
        </span>
      </div>

      {/* Titre */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4">
        {article.title}
      </h1>

      {/* Auteur et date */}
      <div className="flex items-center gap-3 mb-8">
        <div className="avatar placeholder">
          <div className="bg-neutral-focus text-neutral-content rounded-full w-10">
            <span>{article.author[0]}</span>
          </div>
        </div>
        <div>
          <p className="font-semibold">{article.author}</p>
          <p className="text-sm text-gray-500">
            {new Date(article.date).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>

      {/* Contenu */}
      <div className="prose prose-lg max-w-none mb-12">
        {article.content.split('\n\n').map((paragraph, index) => (
          <p key={index} className="mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Utilisation de CommentSection */}
      <CommentSection articleId={article.id} comments={articleComments} />
    </div>
  )
}