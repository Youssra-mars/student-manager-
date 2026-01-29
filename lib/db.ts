// In-memory database simulation for demonstration
// In production, replace with actual database queries

interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  category: string
  status: "draft" | "published" | "archived"
  viewCount: number
  likesCount: number
  tags: string[]
  featuredImageUrl?: string
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

interface Category {
  id: string
  name: string
  slug: string
  description: string
}

interface Tag {
  id: string
  name: string
  slug: string
}

// In-memory storage
const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    slug: "getting-started-nextjs",
    content: "Learn the fundamentals of Next.js and build modern web applications.",
    excerpt: "A comprehensive guide to Next.js basics",
    category: "Technology",
    status: "published",
    viewCount: 245,
    likesCount: 32,
    tags: ["React", "Next.js", "Web Development"],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Advanced React Patterns",
    slug: "advanced-react-patterns",
    content: "Deep dive into advanced React patterns and best practices.",
    excerpt: "Master complex React applications",
    category: "Technology",
    status: "published",
    viewCount: 189,
    likesCount: 28,
    tags: ["React", "JavaScript", "Best Practices"],
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const categories: Category[] = [
  { id: "1", name: "Technology", slug: "technology", description: "All about tech and programming" },
  { id: "2", name: "Design", slug: "design", description: "UI/UX design and creative work" },
  { id: "3", name: "Business", slug: "business", description: "Business insights and strategies" },
  { id: "4", name: "Lifestyle", slug: "lifestyle", description: "Personal development and lifestyle" },
]

const tags: Tag[] = [
  { id: "1", name: "React", slug: "react" },
  { id: "2", name: "Next.js", slug: "nextjs" },
  { id: "3", name: "Web Development", slug: "web-development" },
  { id: "4", name: "CSS", slug: "css" },
  { id: "5", name: "JavaScript", slug: "javascript" },
  { id: "6", name: "Design Systems", slug: "design-systems" },
  { id: "7", name: "Performance", slug: "performance" },
  { id: "8", name: "Best Practices", slug: "best-practices" },
]

export { posts, categories, tags }
export type { Post, Category, Tag }
