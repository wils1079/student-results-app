export interface StudentScores {
  comunicacionEscrita: number
  razonamientoCuantitativo: number
  lecturaCritica: number
  competenciasCiudadanas: number
  ingles: number
  formulacionProyectos: number
  pensamientoCientifico: number
  disenoSoftware: number
}

export interface StudentRecord {
  id: string
  firstName: string
  lastName: string
  document: string
  registrationNumber: string
  scores: StudentScores
  totalScore: number
  level: string
  englishLevel: string
}
