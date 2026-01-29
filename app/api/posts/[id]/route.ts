import { type NextRequest, NextResponse } from "next/server"

let posts: any[] = [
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
]

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = posts.find((p) => p.id === id)

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 })
  }

  return NextResponse.json(post)
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { title, content, excerpt, author, category, tags, status } = await request.json()

    const postIndex = posts.findIndex((p) => p.id === id)
    if (postIndex === -1) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    posts[postIndex] = {
      ...posts[postIndex],
      title,
      content,
      excerpt: excerpt || content.substring(0, 150),
      author,
      category,
      tags,
      status,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(posts[postIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const initialLength = posts.length
  posts = posts.filter((p) => p.id !== id)

  if (posts.length === initialLength) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
