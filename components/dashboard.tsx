"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { Users, BookOpen, UserCheck } from "lucide-react"

interface DashboardProps {
  students: any[]
  classes: any[]
  enrollments: any[]
}

export default function Dashboard({ students, classes, enrollments }: DashboardProps) {
  const totalStudents = students.length
  const totalClasses = classes.length
  const totalEnrollments = enrollments.length

  // Students per level
  const studentsPerLevel = students.reduce((acc, student) => {
    const level = student.level || "Unknown"
    const existing = acc.find((item) => item.level === level)
    if (existing) {
      existing.count += 1
    } else {
      acc.push({ level, count: 1 })
    }
    return acc
  }, [])

  // Students per class
  const studentsPerClass = classes.map((cls) => ({
    className: cls.className,
    students: enrollments.filter((e) => e.courseClass?.id === cls.id).length,
  }))

  // Classes per teacher
  const classesPerTeacher = classes.reduce((acc, cls) => {
    const teacher = cls.teacher || "Unknown"
    const existing = acc.find((item) => item.teacher === teacher)
    if (existing) {
      existing.count += 1
    } else {
      acc.push({ teacher, count: 1 })
    }
    return acc
  }, [])

  const COLORS = ["#4f46e5", "#7c3aed", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-l-4 border-l-indigo-600">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between">
              <span>Total Students</span>
              <Users className="w-5 h-5 text-indigo-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalStudents}</div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Registered students</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-600">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between">
              <span>Total Classes</span>
              <BookOpen className="w-5 h-5 text-purple-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalClasses}</div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Available classes</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-pink-600">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between">
              <span>Total Enrollments</span>
              <UserCheck className="w-5 h-5 text-pink-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalEnrollments}</div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Active enrollments</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Students Per Level */}
        <Card>
          <CardHeader>
            <CardTitle>Students by Level</CardTitle>
            <CardDescription>Distribution of students across levels</CardDescription>
          </CardHeader>
          <CardContent>
            {studentsPerLevel.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={studentsPerLevel}
                    dataKey="count"
                    nameKey="level"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {studentsPerLevel.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-64 text-slate-500">No data available</div>
            )}
          </CardContent>
        </Card>

        {/* Classes Per Teacher */}
        <Card>
          <CardHeader>
            <CardTitle>Classes by Teacher</CardTitle>
            <CardDescription>Number of classes per teacher</CardDescription>
          </CardHeader>
          <CardContent>
            {classesPerTeacher.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={classesPerTeacher}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="teacher" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-64 text-slate-500">No data available</div>
            )}
          </CardContent>
        </Card>

        {/* Students Per Class */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Enrollment by Class</CardTitle>
            <CardDescription>Number of enrolled students per class</CardDescription>
          </CardHeader>
          <CardContent>
            {studentsPerClass.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={studentsPerClass}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="className" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="students" stroke="#7c3aed" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-64 text-slate-500">No data available</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
