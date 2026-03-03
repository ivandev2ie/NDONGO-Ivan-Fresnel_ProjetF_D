'use client'

import { Comment } from '@/types/comment'
import { useState } from 'react'
import Input from './shared/Input'
import Textarea from './shared/Textarea'
import Button from './shared/Button'

interface CommentSectionProps {
  articleId: number
  comments: Comment[]
}

export default function CommentSection({ articleId, comments }: CommentSectionProps) {
  const [newComment, setNewComment] = useState({ author: '', content: '' })

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold mb-6">Commentaires ({comments.length})</h3>
      
      <div className="space-y-4 mb-8">
        {comments.map(comment => (
          <div key={comment.id} className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <div className="flex items-start gap-3">
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img src={comment.avatar} alt={comment.author} />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">{comment.author}</h4>
                  <p className="text-sm text-gray-500">{comment.date}</p>
                  <p className="mt-2">{comment.content}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="alert alert-info">
        <span>Ajout de commentaire bientôt disponible</span>
      </div>
    </div>
  )
}