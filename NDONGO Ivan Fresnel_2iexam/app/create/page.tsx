'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ArticleForm from '@/components/ArticleForm'
import Modal from '@/components/shared/Modal'
import Button from '@/components/shared/Button'

export default function CreateArticlePage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [formData, setFormData] = useState<any>(null)

  const handleSubmit = (data: any) => {
    setFormData(data)
    setShowConfirmModal(true)
  }

  const handleConfirmSubmit = () => {
    setShowConfirmModal(false)
    setIsSubmitting(true)

    setTimeout(() => {
      const newArticle = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString().split('T')[0],
        readTime: Math.ceil(formData.content.split(' ').length / 200)
      }

      // ✅ Affichage dans la console (format JSON)
      console.log('Données saisies :', JSON.stringify(newArticle, null, 2))
      
      // ✅ Alerte avec les données
      alert(JSON.stringify(newArticle, null, 2))

      setIsSubmitting(false)
      
      // Redirection après l'alerte
      setTimeout(() => {
        router.push('/')
      }, 500)
    }, 1500)
  }

  const handleCancel = () => {
    router.push('/')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Créer un nouvel article</h1>
      
      <ArticleForm 
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />

      {/* Modal de confirmation */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirmer la publication"
      >
        <p className="mb-4">
          Êtes-vous sûr de vouloir publier cet article ?
        </p>
        <div className="flex gap-4 justify-end">
          <Button variant="ghost" onClick={() => setShowConfirmModal(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={handleConfirmSubmit}>
            Confirmer
          </Button>
        </div>
      </Modal>
    </div>
  )
}