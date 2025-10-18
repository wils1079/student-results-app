import { MongoClient } from "mongodb";

export async function GET() {
  const uri = process.env.MONGODB_URI;
  console.log("🔍 Valor de MONGODB_URI:", uri); // 👈 agrega este log

  if (!uri) {
    return Response.json({
      ok: false,
      message: "❌ No se encontró MONGODB_URI en el entorno",
    });
  }

  try {
    const client = new MongoClient(uri);
    await client.connect();

    const db = client.db("resultadospruebas");
    const collections = await db.listCollections().toArray();

    return Response.json({
      ok: true,
      message: "✅ Conexión exitosa con MongoDB Atlas",
      database: db.databaseName,
      collections: collections.map((c) => c.name),
    });
  } catch (error: any) {
    return Response.json({
      ok: false,
      message: "❌ Error conectando a MongoDB Atlas",
      error: error.message,
    });
  }
}
