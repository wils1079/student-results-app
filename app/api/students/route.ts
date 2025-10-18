import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("resultadospruebas");

    // Leer todos los documentos de la colección "estudiantes"
    const students = await db.collection("estudiantes").find({}).toArray();

    return NextResponse.json({
      ok: true,
      count: students.length,
      data: students,
    });
  } catch (error: any) {
    console.error("❌ Error al obtener estudiantes:", error);
    return NextResponse.json({
      ok: false,
      message: "Error al obtener los estudiantes",
      error: error.message,
    });
  }
}
