export interface Article {
  id: number
  title: string
  author: string
  content: string
  category: string
  coverImage: string
  date: string
  readTime: number
}

export interface Category {
  id: number
  name: string
  count: number
  icon?: string
}