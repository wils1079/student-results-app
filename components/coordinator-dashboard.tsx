"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import AddRecordForm from "@/components/add-record-form"
import RecordsTable from "@/components/records-table"
import { getAllRecords } from "@/lib/data-store"
import type { StudentRecord } from "@/lib/types"

interface CoordinatorDashboardProps {
  onLogout: () => void
}

export default function CoordinatorDashboard({ onLogout }: CoordinatorDashboardProps) {
  const [records, setRecords] = useState<StudentRecord[]>([])
  const [activeTab, setActiveTab] = useState("view")
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecords = async () => {
      const allRecords = await getAllRecords()
      setRecords(allRecords)
      setLoading(false)
    }
    fetchRecords()
  }, [refreshTrigger])

  const handleRecordAdded = () => {
    setRefreshTrigger((prev) => prev + 1)
    setActiveTab("view")
  }

  const handleRecordsUpdated = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Panel del Coordinador</h1>
            <p className="text-gray-600 mt-1">Gestión de Resultados de Pruebas</p>
          </div>
          <Button onClick={onLogout} className="bg-gray-600 hover:bg-gray-700 text-white">
            Cerrar Sesión
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="add">Agregar Registro</TabsTrigger>
            <TabsTrigger value="view">Ver Registros ({records.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="add">
            <Card className="p-6 bg-white shadow-lg">
              <AddRecordForm onRecordAdded={handleRecordAdded} />
            </Card>
          </TabsContent>

          <TabsContent value="view">
            <Card className="p-6 bg-white shadow-lg">
              {loading ? (
                <p className="text-gray-600">Cargando registros...</p>
              ) : (
                <RecordsTable records={records} onRecordsUpdated={handleRecordsUpdated} />
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
