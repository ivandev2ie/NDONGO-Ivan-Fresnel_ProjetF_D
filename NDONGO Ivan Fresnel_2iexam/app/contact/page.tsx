'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Input from '@/components/shared/Input'
import Textarea from '@/components/shared/Textarea'
import Button from '@/components/shared/Button'
import Modal from '@/components/shared/Modal'

export default function ContactPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowConfirmModal(true)
  }

  const handleConfirmSubmit = () => {
    setShowConfirmModal(false)
    setIsSubmitting(true)

    setTimeout(() => {
      // Création de l'objet message
      const messageData = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString(),
        type: 'message de contact'
      }

      // ✅ Affichage dans la console (format JSON)
      console.log('Données saisies :', JSON.stringify(messageData, null, 2))
      
      // ✅ Alerte avec les données
      alert(JSON.stringify(messageData, null, 2))

      setIsSubmitting(false)
      
      // Redirection après l'alerte
      setTimeout(() => {
        router.push('/')
      }, 500)
    }, 1500)
  }

  const handleCancel = () => {
    setShowConfirmModal(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Contact</h1>
      <p className="text-gray-600 mb-8">
        Une question ? Une suggestion ? N'hésitez pas à nous contacter !
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Nom complet"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Input
          label="Sujet"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <Textarea
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
        />

        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
        </Button>
      </form>

      <div className="mt-12 p-6 bg-base-200 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Autres moyens de nous contacter</h2>
        <div className="space-y-2">
          <p>📧 Email: contact@blog-ui.com</p>
          <p>📞 Téléphone: +33 1 23 45 67 89</p>
          <p>📍 Adresse: 123 Rue de la Technologie, 75000 Paris</p>
        </div>
      </div>

      {/* Modal de confirmation */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirmer l'envoi"
      >
        <p className="mb-4">
          Êtes-vous sûr de vouloir envoyer ce message ?
        </p>
        <div className="bg-base-200 p-4 rounded-lg mb-4 max-h-60 overflow-y-auto">
          <p><strong>Nom:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Sujet:</strong> {formData.subject}</p>
          <p><strong>Message:</strong> {formData.message}</p>
        </div>
        <div className="flex gap-4 justify-end">
          <Button variant="ghost" onClick={handleCancel}>
            Annuler
          </Button>
          <Button variant="primary" onClick={handleConfirmSubmit}>
            Confirmer l'envoi
          </Button>
        </div>
      </Modal>
    </div>
  )
}