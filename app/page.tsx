"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, ClipboardList, BarChart3 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import StudentManagement from "@/components/student-management"
import ClassManagement from "@/components/class-management"
import EnrollmentManagement from "@/components/enrollment-management"
import Dashboard from "@/components/dashboard"

const API_URL = "http://localhost:8080/api"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [students, setStudents] = useState<any[]>([])
  const [classes, setClasses] = useState<any[]>([])
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      setLoading(true)
      const [studentsRes, classesRes, enrollmentsRes] = await Promise.all([
        fetch(`${API_URL}/students`),
        fetch(`${API_URL}/classes`),
        fetch(`${API_URL}/enrollments`),
      ])

      if (studentsRes.ok) setStudents(await studentsRes.json())
      if (classesRes.ok) setClasses(await classesRes.json())
      if (enrollmentsRes.ok) setEnrollments(await enrollmentsRes.json())
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    fetchData()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
              <BookOpen className="w-10 h-10 text-indigo-600" />
              Student Management
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Manage students, classes, and enrollment with ease
            </p>
          </div>
          <Button onClick={handleRefresh} variant="outline" size="lg">
            Refresh Data
          </Button>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 mb-6">
            <TabsTrigger value="dashboard" className="flex items-center gap-1">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Students</span>
            </TabsTrigger>
            <TabsTrigger value="classes" className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Classes</span>
            </TabsTrigger>
            <TabsTrigger value="enrollment" className="flex items-center gap-1">
              <ClipboardList className="w-4 h-4" />
              <span className="hidden sm:inline">Enrollment</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
              </div>
            ) : (
              <Dashboard students={students} classes={classes} enrollments={enrollments} />
            )}
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <StudentManagement students={students} onDataChange={fetchData} />
          </TabsContent>

          {/* Classes Tab */}
          <TabsContent value="classes" className="space-y-6">
            <ClassManagement classes={classes} onDataChange={fetchData} />
          </TabsContent>

          {/* Enrollment Tab */}
          <TabsContent value="enrollment" className="space-y-6">
            <EnrollmentManagement
              students={students}
              classes={classes}
              enrollments={enrollments}
              onDataChange={fetchData}
            />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
