"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getStudentByDocument } from "@/lib/data-store"
import StudentResultsTable from "@/components/student-results-table"
import DetailedResultsModal from "@/components/detailed-results-modal"
import type { StudentRecord } from "@/lib/types"

interface StudentDashboardProps {
  studentDocument: string
  onLogout: () => void
}

export default function StudentDashboard({ studentDocument, onLogout }: StudentDashboardProps) {
  const [student, setStudent] = useState<StudentRecord | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudent = async () => {
      const studentData = await getStudentByDocument(studentDocument)
      setStudent(studentData)
      setLoading(false)
    }
    fetchStudent()
  }, [studentDocument])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">Cargando información del estudiante...</p>
          <Button onClick={onLogout} className="bg-gray-600 hover:bg-gray-700 text-white">
            Volver
          </Button>
        </Card>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">Estudiante no encontrado</p>
          <Button onClick={onLogout} className="bg-gray-600 hover:bg-gray-700 text-white">
            Volver
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Resultados</h1>
            <p className="text-gray-600 mt-1">
              {student.firstName} {student.lastName}
            </p>
          </div>
          <Button onClick={onLogout} className="bg-gray-600 hover:bg-gray-700 text-white">
            Cerrar Sesión
          </Button>
        </div>

        <Card className="p-6 bg-white shadow-lg mb-6">
          <StudentResultsTable student={student} />
        </Card>

        <div className="flex justify-center">
          <Button onClick={() => setShowDetails(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            Ver Resultados Detallados
          </Button>
        </div>

        {showDetails && <DetailedResultsModal student={student} onClose={() => setShowDetails(false)} />}
      </div>
    </div>
  )
}
