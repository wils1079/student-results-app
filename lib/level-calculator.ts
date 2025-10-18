export function calculateLevel(totalScore: number): string | null {
  if (totalScore >= 0 && totalScore <= 125) return "Nivel 1"
  if (totalScore >= 126 && totalScore <= 155) return "Nivel 2"
  if (totalScore >= 156 && totalScore <= 190) return "Nivel 3"
  if (totalScore >= 191 && totalScore <= 300) return "Nivel 4"
  return null
}

export function getApprovalStatus(totalScore: number): string {
  return totalScore > 80 ? "Aprobado" : "No Aprobado"
}
