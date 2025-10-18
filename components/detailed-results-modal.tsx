"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { StudentRecord } from "@/lib/types"

interface DetailedResultsModalProps {
  student: StudentRecord
  onClose: () => void
}

export default function DetailedResultsModal({ student, onClose }: DetailedResultsModalProps) {
  const subjects = [
    { name: "Comunicación Escrita", score: student.scores.comunicacionEscrita },
    { name: "Razonamiento Cuantitativo", score: student.scores.razonamientoCuantitativo },
    { name: "Lectura Crítica", score: student.scores.lecturaCritica },
    { name: "Competencias Ciudadanas", score: student.scores.competenciasCiudadanas },
    { name: "Inglés", score: student.scores.ingles },
    { name: "Formulación de Proyectos", score: student.scores.formulacionProyectos },
    { name: "Pensamiento Científico", score: student.scores.pensamientoCientifico },
    { name: "Diseño de Software", score: student.scores.disenoSoftware },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl bg-white shadow-xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Resultados Detallados</h2>

          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Estudiante:</span> {student.firstName} {student.lastName}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Documento:</span> {student.document}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Nivel de Inglés:</span> {student.englishLevel}
            </p>
          </div>

          <div className="space-y-3 mb-6">
            {subjects.map((subject) => (
              <div key={subject.name} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700 font-medium">{subject.name}</span>
                <span className="text-lg font-bold text-blue-600">{subject.score}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3">
            <Button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white">
              Cerrar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
