"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface CoordinatorLoginProps {
  onLogin: (password: string) => void
}

export default function CoordinatorLogin({ onLogin }: CoordinatorLoginProps) {
  const [showPassword, setShowPassword] = useState(false)

  const handleCoordinatorAccess = () => {
    onLogin("coordinator")
  }

  return (
    <Card className="p-6 bg-white shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceso Coordinador</h2>
      <p className="text-gray-600 text-sm mb-4">
        Haga clic para acceder al panel de coordinador y gestionar registros de resultados.
      </p>
      <Button onClick={handleCoordinatorAccess} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
        Iniciar como Coordinador
      </Button>
    </Card>
  )
}
