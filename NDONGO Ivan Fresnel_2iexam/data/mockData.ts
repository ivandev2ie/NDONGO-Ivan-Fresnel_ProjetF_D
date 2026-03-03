import { Article, Category, Comment } from '@/types/article'

export const categories: Category[] = [
  { id: 1, name: 'Développement', count: 8, icon: '💻' },
  { id: 2, name: 'Design', count: 5, icon: '🎨' },
  { id: 3, name: 'Tutoriels', count: 6, icon: '📚' },
  { id: 4, name: 'Actualités', count: 4, icon: '📰' },
  { id: 5, name: 'Astuces', count: 7, icon: '💡' },
]

export const articles: Article[] = [
  {
    id: 1,
    title: "Introduction à Next.js 16",
    author: "Jean Dupont",
    content: `Next.js est un framework React qui permet de créer des applications web performantes. Avec la version 16, de nombreuses fonctionnalités ont été ajoutées pour améliorer l'expérience développeur.

    Dans cet article, nous allons explorer les principales nouveautés et comment les utiliser dans vos projets. Le App Router devient la norme et offre une meilleure organisation du code.

    Les Server Components permettent de réduire la taille du bundle JavaScript envoyé au client, améliorant ainsi les performances de chargement.`,
    category: "Développement",
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&auto=format",
    date: "2024-02-15",
    readTime: 5
  },
  {
    id: 2,
    title: "Les meilleures pratiques UI/UX en 2024",
    author: "Marie Martin",
    content: `L'expérience utilisateur est au cœur de la conception d'applications modernes. En 2024, les tendances évoluent vers plus de simplicité et d'accessibilité.

    Découvrez comment créer des interfaces qui plaisent aux utilisateurs tout en restant fonctionnelles. Les micro-interactions et les animations subtiles font toute la différence.

    L'accessibilité n'est plus une option mais une nécessité. Apprenez à rendre vos applications utilisables par tous.`,
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&auto=format",
    date: "2024-02-10",
    readTime: 4
  },
  {
    id: 3,
    title: "Maîtriser DaisyUI avec Tailwind",
    author: "Pierre Bernard",
    content: `DaisyUI est une bibliothèque de composants qui s'intègre parfaitement avec Tailwind CSS. Elle offre des composants prêts à l'emploi tout en restant personnalisable.

    Dans ce tutoriel, nous allons voir comment utiliser les classes DaisyUI pour créer rapidement des interfaces professionnelles. Les thèmes intégrés permettent de changer l'apparence en un clic.

    La combinaison de Tailwind et DaisyUI est un vrai gain de productivité pour les développeurs frontend.`,
    category: "Tutoriels",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format",
    date: "2024-02-05",
    readTime: 7
  },
  {
    id: 4,
    title: "L'importance du responsive design",
    author: "Sophie Dubois",
    content: `Aujourd'hui, plus de 60% du trafic web provient des appareils mobiles. Un design responsive n'est donc plus une option.

    Apprenez les techniques pour créer des sites qui s'adaptent à tous les écrans. Les media queries et les grilles flexibles sont vos meilleurs alliés.

    Testez toujours vos créations sur différents appareils pour garantir une expérience optimale.`,
    category: "Astuces",
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format",
    date: "2024-01-28",
    readTime: 3
  }
]

export const comments: Comment[] = [
  {
    id: 1,
    articleId: 1,
    author: "Alice",
    content: "Super article ! Très instructif.",
    date: "2024-02-16",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice"
  },
  {
    id: 2,
    articleId: 1,
    author: "Bob",
    content: "Merci pour ces explications claires.",
    date: "2024-02-16",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob"
  }
]