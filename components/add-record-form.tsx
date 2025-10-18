"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { addRecord } from "@/lib/data-store"
import { calculateLevel } from "@/lib/level-calculator"

interface AddRecordFormProps {
  onRecordAdded: () => void
}

export default function AddRecordForm({ onRecordAdded }: AddRecordFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    document: "",
    registrationNumber: "",
    comunicacionEscrita: "",
    razonamientoCuantitativo: "",
    lecturaCritica: "",
    competenciasCiudadanas: "",
    ingles: "",
    formulacionProyectos: "",
    pensamientoCientifico: "",
    disenoSoftware: "",
    englishLevel: "C1",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const scores = {
        comunicacionEscrita: Number.parseInt(formData.comunicacionEscrita) || 0,
        razonamientoCuantitativo: Number.parseInt(formData.razonamientoCuantitativo) || 0,
        lecturaCritica: Number.parseInt(formData.lecturaCritica) || 0,
        competenciasCiudadanas: Number.parseInt(formData.competenciasCiudadanas) || 0,
        ingles: Number.parseInt(formData.ingles) || 0,
        formulacionProyectos: Number.parseInt(formData.formulacionProyectos) || 0,
        pensamientoCientifico: Number.parseInt(formData.pensamientoCientifico) || 0,
        disenoSoftware: Number.parseInt(formData.disenoSoftware) || 0,
      }

      const totalScore = Object.values(scores).reduce((a, b) => a + b, 0)
      const level = calculateLevel(totalScore)

      if (!level) {
        setError("El puntaje total está fuera del rango permitido (0-300)")
        setLoading(false)
        return
      }

      const newRecord = {
        id: Date.now().toString(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        document: formData.document,
        registrationNumber: formData.registrationNumber,
        scores,
        totalScore,
        level,
        englishLevel: formData.englishLevel,
      }

      const result = await addRecord(newRecord)
      if (!result) {
        setError("Error al agregar el registro. Por favor, intente de nuevo.")
        setLoading(false)
        return
      }

      setFormData({
        firstName: "",
        lastName: "",
        document: "",
        registrationNumber: "",
        comunicacionEscrita: "",
        razonamientoCuantitativo: "",
        lecturaCritica: "",
        competenciasCiudadanas: "",
        ingles: "",
        formulacionProyectos: "",
        pensamientoCientifico: "",
        disenoSoftware: "",
        englishLevel: "C1",
      })

      onRecordAdded()
    } catch (err) {
      setError("Error al agregar el registro. Por favor, intente de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
          <Input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="Nombre del estudiante"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
          <Input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="Apellido del estudiante"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Documento</label>
          <Input
            type="text"
            name="document"
            value={formData.document}
            onChange={handleChange}
            required
            placeholder="Número de documento"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Número de Registro</label>
          <Input
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            required
            placeholder="Número de registro"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Puntajes por Asignatura</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Comunicación Escrita</label>
            <Input
              type="number"
              name="comunicacionEscrita"
              value={formData.comunicacionEscrita}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Razonamiento Cuantitativo</label>
            <Input
              type="number"
              name="razonamientoCuantitativo"
              value={formData.razonamientoCuantitativo}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lectura Crítica</label>
            <Input
              type="number"
              name="lecturaCritica"
              value={formData.lecturaCritica}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Competencias Ciudadanas</label>
            <Input
              type="number"
              name="competenciasCiudadanas"
              value={formData.competenciasCiudadanas}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Inglés</label>
            <Input
              type="number"
              name="ingles"
              value={formData.ingles}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Formulación de Proyectos</label>
            <Input
              type="number"
              name="formulacionProyectos"
              value={formData.formulacionProyectos}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pensamiento Científico</label>
            <Input
              type="number"
              name="pensamientoCientifico"
              value={formData.pensamientoCientifico}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Diseño de Software</label>
            <Input
              type="number"
              name="disenoSoftware"
              value={formData.disenoSoftware}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Nivel de Inglés</label>
        <select
          name="englishLevel"
          value={formData.englishLevel}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="C1">C1</option>
          <option value="C2">C2</option>
          <option value="A1">A1</option>
          <option value="A2">A2</option>
          <option value="B1">B1</option>
          <option value="B2">B2</option>
        </select>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
        {loading ? "Agregando..." : "Agregar Registro"}
      </Button>
    </form>
  )
}
