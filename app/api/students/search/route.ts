// app/api/students/search/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const q = (url.searchParams.get("q") || "").trim();

    if (!q) {
      return NextResponse.json(
        { ok: false, message: "Falta el parámetro q" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("resultadospruebas");

    // 🔍 Búsqueda exacta del campo "documento"
    const student = await db.collection("estudiantes").findOne({ documento: q });

    if (!student) {
      return NextResponse.json({
        ok: true,
        count: 0,
        message: "Documento no encontrado",
        data: [],
      });
    }

    return NextResponse.json({
      ok: true,
      count: 1,
      data: [student],
    });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, message: "Error conectando a MongoDB", error: error.message },
      { status: 500 }
    );
  }
}
