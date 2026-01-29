"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2 } from "lucide-react"

interface EnrollmentManagementProps {
  students: any[]
  classes: any[]
  enrollments: any[]
  onDataChange: () => void
}

const API_URL = "http://localhost:8080/api"

export default function EnrollmentManagement({
  students,
  classes,
  enrollments,
  onDataChange,
}: EnrollmentManagementProps) {
  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<string>("")
  const [selectedClass, setSelectedClass] = useState<string>("")

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedStudent || !selectedClass) return

    try {
      const response = await fetch(
        `${API_URL}/enrollments/enroll?studentId=${selectedStudent}&classId=${selectedClass}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        },
      )

      if (response.ok) {
        setShowForm(false)
        setSelectedStudent("")
        setSelectedClass("")
        onDataChange()
      }
    } catch (error) {
      console.error("Error enrolling student:", error)
    }
  }

  const handleRemoveEnrollment = async (id: number) => {
    if (confirm("Are you sure you want to remove this enrollment?")) {
      try {
        await fetch(`${API_URL}/enrollments/${id}`, { method: "DELETE" })
        onDataChange()
      } catch (error) {
        console.error("Error removing enrollment:", error)
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Header with button */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Enrollment Management</h2>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-pink-600 hover:bg-pink-700 text-white">
              <Plus className="w-4 h-4" />
              Enroll Student
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Enroll Student in Class</DialogTitle>
              <DialogDescription>Select a student and a class to create an enrollment</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleEnroll} className="space-y-4">
              <div>
                <Label htmlFor="student">Select Student</Label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id.toString()}>
                        {student.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="class">Select Class</Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id.toString()}>
                        {cls.className}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white">
                Enroll
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Enrollments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Enrollments</CardTitle>
          <CardDescription>Total enrollments: {enrollments.length}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Teacher</TableHead>
                  <TableHead>Enrollment Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {enrollments.map((enrollment) => {
                  const student = students.find((s) => s.id === enrollment.student?.id)
                  const cls = classes.find((c) => c.id === enrollment.courseClass?.id)
                  return (
                    <TableRow key={enrollment.id}>
                      <TableCell className="font-medium">{student?.name || "Unknown"}</TableCell>
                      <TableCell>{cls?.className || "Unknown"}</TableCell>
                      <TableCell>{cls?.teacher || "Unknown"}</TableCell>
                      <TableCell>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {enrollment.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => handleRemoveEnrollment(enrollment.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
            {enrollments.length === 0 && (
              <div className="flex items-center justify-center py-8 text-slate-500">No enrollments found</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
