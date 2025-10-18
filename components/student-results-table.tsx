"use client"

import type { StudentRecord } from "@/lib/types"
import { getApprovalStatus } from "@/lib/level-calculator"

interface StudentResultsTableProps {
  student: StudentRecord
}

export default function StudentResultsTable({ student }: StudentResultsTableProps) {
  const status = getApprovalStatus(student.totalScore)

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">Nombre</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">Apellido</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">Documento</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">Registro</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">Puntaje Total</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">Nivel</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-100 hover:bg-gray-50">
            <td className="py-3 px-4 text-gray-900">{student.firstName}</td>
            <td className="py-3 px-4 text-gray-900">{student.lastName}</td>
            <td className="py-3 px-4 text-gray-900">{student.document}</td>
            <td className="py-3 px-4 text-gray-900">{student.registrationNumber}</td>
            <td className="py-3 px-4 text-center font-semibold text-gray-900">{student.totalScore}</td>
            <td className="py-3 px-4 text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold">
                {student.level}
              </span>
            </td>
            <td className="py-3 px-4 text-center">
              <span
                className={`inline-block px-3 py-1 rounded-full font-semibold ${
                  status === "Aprobado" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}
              >
                {status}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
