'use client'

import { Article } from '@/types/article'
import ArticleCard from './ArticleCard'

interface ArticleListProps {
  articles: Article[]
  isLoading?: boolean
}

export default function ArticleList({ articles, isLoading = false }: ArticleListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="alert alert-info">
        <span>Aucun article trouvé</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}