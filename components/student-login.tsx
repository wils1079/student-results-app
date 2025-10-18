"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { getStudentByDocument } from "@/lib/data-store"

interface StudentLoginProps {
  onLogin: (document: string) => void
}

export default function StudentLogin({ onLogin }: StudentLoginProps) {
  const [document, setDocument] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const student = await getStudentByDocument(document)
      if (student) {
        onLogin(document)
      } else {
        setError("Documento no encontrado. Por favor, verifique e intente de nuevo.")
      }
    } catch (err) {
      setError("Error al conectar con el servidor. Intente de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6 bg-white shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceso Estudiante</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
          <Input
            type="text"
            placeholder="Ingrese su número de documento"
            value={document}
            onChange={(e) => setDocument(e.target.value)}
            disabled={loading}
            className="w-full"
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <Button
          type="submit"
          disabled={!document || loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          {loading ? "Verificando..." : "Acceder"}
        </Button>
      </form>
    </Card>
  )
}
