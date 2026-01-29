"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Heart, FileText, TrendingUp } from "lucide-react"

export default function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch("/api/analytics")
        const data = await res.json()
        setAnalytics(data)
      } catch (error) {
        console.error("Failed to fetch analytics:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (loading) {
    return <div className="text-center py-12">Loading analytics...</div>
  }

  if (!analytics) {
    return <div className="text-center py-12">Failed to load analytics</div>
  }

  const statCards = [
    {
      icon: FileText,
      label: "Published Posts",
      value: analytics.totalPosts,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Eye,
      label: "Total Views",
      value: analytics.totalViews.toLocaleString(),
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Heart,
      label: "Total Likes",
      value: analytics.totalLikes.toLocaleString(),
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: TrendingUp,
      label: "Avg Views/Post",
      value: analytics.avgViewsPerPost,
      color: "bg-purple-500/10 text-purple-600",
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {stat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Posts</CardTitle>
          <CardDescription>Your most viewed posts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.topPosts.map((post: any) => (
              <div key={post.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{post.title}</p>
                </div>
                <div className="flex gap-6 text-sm">
                  <span className="text-muted-foreground">{post.viewCount} views</span>
                  <span className="text-muted-foreground">{post.likesCount} likes</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
