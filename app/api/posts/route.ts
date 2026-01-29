import { type NextRequest, NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"

const posts: any[] = [
  {
    id: "1",
    title: "Welcome to Posts Manager",
    content: "This is a sample post. You can create, edit, and delete posts using this intuitive interface.",
    excerpt: "A comprehensive blogging platform",
    author: "Demo User",
    category: "Technology",
    tags: ["React", "Next.js"],
    status: "published",
    viewCount: 245,
    likesCount: 32,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Advanced React Patterns",
    content: "Deep dive into advanced React patterns and best practices for building scalable applications.",
    excerpt: "Master complex React applications",
    author: "Tech Author",
    category: "Technology",
    tags: ["React", "Best Practices"],
    status: "published",
    viewCount: 189,
    likesCount: 28,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const search = searchParams.get("search") || ""
  const category = searchParams.get("category") || ""
  const status = searchParams.get("status") || ""
  const sort = searchParams.get("sort") || "newest"
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")

  const filtered = posts.filter((post) => {
    const matchesSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === "" || post.category.toLowerCase() === category.toLowerCase()
    const matchesStatus = status === "" || post.status === status

    return matchesSearch && matchesCategory && matchesStatus
  })

  if (sort === "newest") {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  } else if (sort === "oldest") {
    filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
  } else if (sort === "popular") {
    filtered.sort((a, b) => b.viewCount - a.viewCount)
  } else if (sort === "trending") {
    filtered.sort((a, b) => b.likesCount - a.likesCount)
  }

  const totalCount = filtered.length
  const skip = (page - 1) * limit
  const paginated = filtered.slice(skip, skip + limit)

  return NextResponse.json({
    data: paginated,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, excerpt, author, category, tags, status } = await request.json()

    if (!title || !content || !author) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newPost = {
      id: uuidv4(),
      title,
      content,
      excerpt: excerpt || content.substring(0, 150),
      author,
      category: category || "Technology",
      tags: tags || [],
      status: status || "draft",
      viewCount: 0,
      likesCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: status === "published" ? new Date().toISOString() : null,
    }

    posts.push(newPost)
    return NextResponse.json(newPost, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
