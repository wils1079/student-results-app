"use client";

import { useState } from "react";

export default function StudentsPage() {
  const [doc, setDoc] = useState("");
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setStudent(null);

    const q = doc.trim();
    if (!q) {
      setError("Ingrese un número de documento.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/students/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();

      if (!data.ok || data.count === 0) {
        setError("Documento no encontrado. Por favor, verifique e intente de nuevo.");
      } else {
        setStudent(data.data[0]);
      }
    } catch (err: any) {
      setError("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Buscar estudiante</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: 12 }}>
        <label>
          Número de Documento:
          <input
            type="text"
            value={doc}
            onChange={(e) => setDoc(e.target.value)}
            placeholder="Ej: 10203040"
            style={{ marginLeft: 8 }}
          />
        </label>
        <button type="submit" style={{ marginLeft: 8 }} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {student && (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 12,
            marginTop: 16,
          }}
        >
          <h2>Resultado</h2>
          <p>
            <strong>Nombre:</strong> {student.primerNombre} {student.primerApellido}
          </p>
          <p>
            <strong>Documento:</strong> {student.documento}
          </p>
          <p>
            <strong>Número de Registro:</strong> {student.numeroRegistro}
          </p>
          <p>
            <strong>Puntaje Total:</strong> {student.puntajeTotal}
          </p>
          <p>
            <strong>Nivel:</strong> {student.nivel}
          </p>
          <p>
            <strong>Estado:</strong> {student.estado}
          </p>
        </div>
      )}
    </main>
  );
}
