import { type NextRequest, NextResponse } from "next/server"

// Mock posts data
const posts: any[] = [
  {
    id: "1",
    title: "Welcome to Posts Manager",
    viewCount: 245,
    likesCount: 32,
    status: "published",
  },
  {
    id: "2",
    title: "Advanced React Patterns",
    viewCount: 189,
    likesCount: 28,
    status: "published",
  },
]

export async function GET(request: NextRequest) {
  const publishedPosts = posts.filter((p) => p.status === "published")
  const totalViews = publishedPosts.reduce((sum, p) => sum + p.viewCount, 0)
  const totalLikes = publishedPosts.reduce((sum, p) => sum + p.likesCount, 0)
  const avgViewsPerPost = publishedPosts.length ? Math.round(totalViews / publishedPosts.length) : 0

  return NextResponse.json({
    totalPosts: publishedPosts.length,
    totalViews,
    totalLikes,
    avgViewsPerPost,
    topPosts: publishedPosts.sort((a, b) => b.viewCount - a.viewCount).slice(0, 5),
  })
}
