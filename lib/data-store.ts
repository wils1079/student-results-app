import type { StudentRecord } from "./types"

export async function initializeSampleData() {
  // Sample data initialization is now handled by the backend
  // This function is kept for compatibility but does nothing
}

export async function getAllRecords(): Promise<StudentRecord[]> {
  try {
    const response = await fetch("/api/students")
    if (!response.ok) throw new Error("Failed to fetch records")
    return await response.json()
  } catch (error) {
    console.error("Error fetching records:", error)
    return []
  }
}

export async function getStudentByDocument(document: string): Promise<StudentRecord | null> {
  try {
    const response = await fetch(`/api/students/search?document=${encodeURIComponent(document)}`)
    if (!response.ok) {
      if (response.status === 404) return null
      throw new Error("Failed to fetch student")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching student:", error)
    return null
  }
}

export async function addRecord(record: StudentRecord): Promise<StudentRecord | null> {
  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    })
    if (!response.ok) throw new Error("Failed to add record")
    return await response.json()
  } catch (error) {
    console.error("Error adding record:", error)
    return null
  }
}

export async function updateRecord(updatedRecord: StudentRecord): Promise<boolean> {
  try {
    const response = await fetch(`/api/students/${updatedRecord.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRecord),
    })
    if (!response.ok) throw new Error("Failed to update record")
    return true
  } catch (error) {
    console.error("Error updating record:", error)
    return false
  }
}

export async function deleteRecord(id: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/students/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) throw new Error("Failed to delete record")
    return true
  } catch (error) {
    console.error("Error deleting record:", error)
    return false
  }
}
