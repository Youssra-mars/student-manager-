"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Calendar, User } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface PostsListProps {
  posts: any[]
  onEdit: (post: any) => void
  onDelete: (id: string) => void
}

export default function PostsList({ posts, onEdit, onDelete }: PostsListProps) {
  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <Card key={post.id} className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <CardTitle className="line-clamp-2 text-xl">{post.title}</CardTitle>
                <CardDescription className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                  </span>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-foreground line-clamp-3 mb-4">{post.content}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => onEdit(post)} className="gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(post.id)}
                className="gap-2 text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
