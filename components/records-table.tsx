"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { deleteRecord, updateRecord } from "@/lib/data-store"
import { getApprovalStatus } from "@/lib/level-calculator"
import EditRecordModal from "@/components/edit-record-modal"
import type { StudentRecord } from "@/lib/types"

interface RecordsTableProps {
  records: StudentRecord[]
  onRecordsUpdated: () => void
}

export default function RecordsTable({ records, onRecordsUpdated }: RecordsTableProps) {
  const [editingRecord, setEditingRecord] = useState<StudentRecord | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleDelete = async (id: string) => {
    if (deletingId === id) {
      setLoading(true)
      const success = await deleteRecord(id)
      setLoading(false)
      if (success) {
        setDeletingId(null)
        onRecordsUpdated()
      }
    } else {
      setDeletingId(id)
    }
  }

  const handleCancelDelete = () => {
    setDeletingId(null)
  }

  const handleEditSave = async (updatedRecord: StudentRecord) => {
    setLoading(true)
    const success = await updateRecord(updatedRecord)
    setLoading(false)
    if (success) {
      setEditingRecord(null)
      onRecordsUpdated()
    }
  }

  if (records.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No hay registros disponibles.</p>
        <p className="text-gray-500 text-sm">Agregue un nuevo registro para comenzar.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Nombre</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Documento</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Puntaje</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Nivel</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Estado</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-900">
                  {record.firstName} {record.lastName}
                </td>
                <td className="py-3 px-4 text-gray-900">{record.document}</td>
                <td className="py-3 px-4 text-center font-semibold text-gray-900">{record.totalScore}</td>
                <td className="py-3 px-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold text-xs">
                    {record.level}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-block px-3 py-1 rounded-full font-semibold text-xs ${
                      getApprovalStatus(record.totalScore) === "Aprobado"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {getApprovalStatus(record.totalScore)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex gap-2 justify-center">
                    <Button
                      onClick={() => setEditingRecord(record)}
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                      disabled={loading}
                    >
                      Editar
                    </Button>
                    <Button
                      onClick={() => handleDelete(record.id)}
                      size="sm"
                      disabled={loading}
                      className={`text-xs ${
                        deletingId === record.id
                          ? "bg-red-600 hover:bg-red-700 text-white"
                          : "bg-gray-600 hover:bg-gray-700 text-white"
                      }`}
                    >
                      {deletingId === record.id ? "Confirmar" : "Eliminar"}
                    </Button>
                    {deletingId === record.id && (
                      <Button
                        onClick={handleCancelDelete}
                        size="sm"
                        disabled={loading}
                        className="bg-gray-400 hover:bg-gray-500 text-white text-xs"
                      >
                        Cancelar
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingRecord && (
        <EditRecordModal record={editingRecord} onSave={handleEditSave} onClose={() => setEditingRecord(null)} />
      )}
    </div>
  )
}
