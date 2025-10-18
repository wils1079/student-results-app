# Guía de Despliegue en Render con MongoDB

## Requisitos Previos

1. Cuenta en [Render.com](https://render.com)
2. Cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
3. Git instalado en tu computadora
4. Repositorio en GitHub

## Paso 1: Configurar MongoDB Atlas

### 1.1 Crear un Cluster
1. Ve a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea una cuenta o inicia sesión
3. Haz clic en "Create" para crear un nuevo proyecto
4. Selecciona "Build a Cluster"
5. Elige el plan gratuito (M0 Sandbox)
6. Selecciona tu región preferida
7. Haz clic en "Create Cluster"

### 1.2 Crear Usuario de Base de Datos
1. En el panel de MongoDB Atlas, ve a "Database Access"
2. Haz clic en "Add New Database User"
3. Crea un usuario con contraseña segura
4. Anota el usuario y contraseña (los necesitarás después)

### 1.3 Obtener la Cadena de Conexión
1. Ve a "Clusters" y haz clic en "Connect"
2. Selecciona "Connect your application"
3. Copia la cadena de conexión (MongoDB URI)
4. Reemplaza `<password>` con tu contraseña
5. Reemplaza `myFirstDatabase` con `student_results`

Ejemplo:
\`\`\`
mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/student_results?retryWrites=true&w=majority
\`\`\`

### 1.4 Permitir Acceso desde Cualquier IP
1. Ve a "Network Access"
2. Haz clic en "Add IP Address"
3. Selecciona "Allow access from anywhere" (0.0.0.0/0)
4. Confirma

## Paso 2: Preparar tu Aplicación

### 2.1 Instalar Dependencias
\`\`\`bash
npm install mongodb
\`\`\`

### 2.2 Crear archivo .env.local (para desarrollo local)
\`\`\`
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/student_results?retryWrites=true&w=majority
MONGODB_DB_NAME=student_results
\`\`\`

### 2.3 Probar Localmente
\`\`\`bash
npm run dev
\`\`\`

Visita `http://localhost:3000` y verifica que funcione.

## Paso 3: Subir a GitHub

### 3.1 Inicializar Repositorio Git
\`\`\`bash
git init
git add .
git commit -m "Initial commit: Student results app with MongoDB"
\`\`\`

### 3.2 Crear Repositorio en GitHub
1. Ve a [GitHub.com](https://github.com)
2. Haz clic en "New repository"
3. Nombra tu repositorio (ej: `student-results-app`)
4. No inicialices con README (ya tienes archivos)
5. Haz clic en "Create repository"

### 3.3 Subir tu Código
\`\`\`bash
git remote add origin https://github.com/tu-usuario/student-results-app.git
git branch -M main
git push -u origin main
\`\`\`

## Paso 4: Desplegar en Render

### 4.1 Conectar Render con GitHub
1. Ve a [Render.com](https://render.com)
2. Crea una cuenta o inicia sesión
3. Haz clic en "New +"
4. Selecciona "Web Service"
5. Haz clic en "Connect a repository"
6. Autoriza Render para acceder a tu GitHub
7. Selecciona tu repositorio `student-results-app`

### 4.2 Configurar el Servicio Web
1. **Name**: `student-results-app`
2. **Environment**: `Node`
3. **Build Command**: `npm install && npm run build`
4. **Start Command**: `npm start`
5. **Plan**: Selecciona el plan gratuito

### 4.3 Agregar Variables de Entorno
1. En la sección "Environment", haz clic en "Add Environment Variable"
2. Agrega las siguientes variables:

\`\`\`
MONGODB_URI = mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/student_results?retryWrites=true&w=majority
MONGODB_DB_NAME = student_results
\`\`\`

### 4.4 Desplegar
1. Haz clic en "Create Web Service"
2. Render comenzará a construir y desplegar tu aplicación
3. Espera a que se complete (puede tomar 5-10 minutos)
4. Una vez completado, verás una URL como: `https://student-results-app.onrender.com`

## Paso 5: Inicializar Datos en MongoDB

### 5.1 Agregar Datos de Ejemplo
1. Ve a MongoDB Atlas
2. Haz clic en "Collections"
3. Crea una nueva colección llamada `students`
4. Inserta documentos de ejemplo:

\`\`\`json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "document": "1234567890",
  "registrationNumber": "REG001",
  "scores": {
    "comunicacionEscrita": 45,
    "razonamientoCuantitativo": 50,
    "lecturaCritica": 48,
    "competenciasCiudadanas": 42,
    "ingles": 55,
    "formulacionProyectos": 40,
    "pensamientoCientifico": 38,
    "disenoSoftware": 35
  },
  "totalScore": 353,
  "level": "Nivel 4",
  "englishLevel": "B2"
}
\`\`\`

## Paso 6: Verificar el Despliegue

1. Abre tu URL de Render en el navegador
2. Prueba el login de estudiante con documento: `1234567890`
3. Prueba el acceso de coordinador
4. Intenta agregar un nuevo registro

## Solución de Problemas

### Error: "MONGODB_URI is not defined"
- Verifica que hayas agregado las variables de entorno en Render
- Espera 5 minutos después de agregar las variables
- Redeploy la aplicación

### Error: "Failed to connect to MongoDB"
- Verifica que la IP esté permitida en MongoDB Atlas (Network Access)
- Verifica que la cadena de conexión sea correcta
- Verifica que el usuario y contraseña sean correctos

### La aplicación se carga pero no muestra datos
- Verifica que hayas insertado datos en la colección `students`
- Revisa los logs en Render para errores

### Cómo ver los logs en Render
1. Ve a tu servicio en Render
2. Haz clic en "Logs"
3. Busca mensajes de error

## Actualizar la Aplicación

Después de hacer cambios en tu código:

\`\`\`bash
git add .
git commit -m "Descripción de cambios"
git push origin main
\`\`\`

Render automáticamente detectará los cambios y redesplegará la aplicación.

## Próximos Pasos

- Agregar autenticación más segura para coordinadores
- Implementar validación de datos más robusta
- Agregar exportación de datos a Excel/PDF
- Implementar búsqueda y filtrado avanzado
- Agregar gráficos de estadísticas

## Soporte

Si encuentras problemas:
1. Revisa los logs en Render
2. Verifica la conexión a MongoDB Atlas
3. Consulta la documentación de [Render](https://render.com/docs)
4. Consulta la documentación de [MongoDB](https://docs.mongodb.com)
