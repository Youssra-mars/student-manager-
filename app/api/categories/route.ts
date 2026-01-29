import { NextResponse } from "next/server"

const categories = [
  { id: "1", name: "Technology", slug: "technology", description: "All about tech and programming" },
  { id: "2", name: "Design", slug: "design", description: "UI/UX design and creative work" },
  { id: "3", name: "Business", slug: "business", description: "Business insights and strategies" },
  { id: "4", name: "Lifestyle", slug: "lifestyle", description: "Personal development and lifestyle" },
]

export async function GET() {
  return NextResponse.json(categories)
}
