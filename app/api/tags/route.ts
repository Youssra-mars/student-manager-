import { NextResponse } from "next/server"

const tags = [
  { id: "1", name: "React", slug: "react" },
  { id: "2", name: "Next.js", slug: "nextjs" },
  { id: "3", name: "Web Development", slug: "web-development" },
  { id: "4", name: "CSS", slug: "css" },
  { id: "5", name: "JavaScript", slug: "javascript" },
  { id: "6", name: "Design Systems", slug: "design-systems" },
  { id: "7", name: "Performance", slug: "performance" },
  { id: "8", name: "Best Practices", slug: "best-practices" },
]

export async function GET() {
  return NextResponse.json(tags)
}
