'use client'

import Link from 'next/link'
import { Article } from '@/types/article'
import Badge from './shared/Badge'

interface ArticleCardProps {
  article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
      <figure className="h-48 w-full overflow-hidden bg-gray-200">
        <img 
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </figure>
      
      <div className="card-body">
        <div className="flex justify-between items-start">
          <Badge variant="primary">{article.category}</Badge>
          <span className="text-sm text-gray-500">{article.readTime} min</span>
        </div>
        
        <h2 className="card-title">
          <Link href={`/article/${article.id}`} className="hover:text-primary">
            {article.title}
          </Link>
        </h2>
        
        <p className="text-sm text-gray-600">{article.author} • {article.date}</p>
        
        <p className="line-clamp-3 text-gray-600 mt-2">
          {article.content.substring(0, 150)}...
        </p>
        
        <div className="card-actions justify-end mt-4">
          <Link href={`/article/${article.id}`} className="btn btn-primary btn-sm">
            Lire la suite
          </Link>
        </div>
      </div>
    </div>
  )
}