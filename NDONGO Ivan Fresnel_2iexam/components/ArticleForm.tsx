'use client'

import { useState } from 'react'
import Input from './shared/Input'
import Textarea from './shared/Textarea'
import Select from './shared/Select'
import Button from './shared/Button'
import { categories } from '@/data/mockData'

interface ArticleFormProps {
  onSubmit: (data: any) => void
  onCancel: () => void
  isSubmitting?: boolean
}

export default function ArticleForm({ onSubmit, onCancel, isSubmitting = false }: ArticleFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: '',
    category: '',
    coverImage: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input label="Titre" name="title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
      <Input label="Auteur" name="author" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} required />
      <Select label="Catégorie" name="category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} options={categories.map(c => ({ value: c.name, label: c.name }))} required />
      <Input label="Image URL" name="coverImage" value={formData.coverImage} onChange={(e) => setFormData({...formData, coverImage: e.target.value})} />
      <Textarea label="Contenu" name="content" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} required rows={8} />
      <div className="flex gap-4 justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>Annuler</Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>{isSubmitting ? 'Publication...' : 'Publier'}</Button>
      </div>
    </form>
  )
}