# Guía Completa: Inicialización del Backend LUMINA

## 📋 Resumen General

El backend de LUMINA está construido con **Node.js**, **Express**, **TypeScript**, **MongoDB** (mediante Mongoose) y **Google Gemini AI**. Este documento proporciona instrucciones paso a paso para configurar y ejecutar el servidor.

---

## 🚀 Requisitos Previos

Antes de iniciar, asegúrate de tener instalados:

1. **Node.js** (v18 o superior) - [Descargar](https://nodejs.org/)
2. **npm** (incluido con Node.js)
3. **MongoDB** - Puede ser local o en la nube (Atlas)
4. **Google API Key** para acceder a Gemini AI

Verificar instalación:
```bash
node --version
npm --version
```

---

## 📦 Estructura del Backend

```
backend/
├── src/
│   ├── index.ts                 # Punto de entrada principal
│   ├── controllers/
│   │   └── generarGuionesController.ts  # Lógica de generación de guiones
│   ├── middlewares/
│   │   ├── errorHandler.ts      # Manejo centralizado de errores
│   │   └── validation.ts        # Validación de datos
│   ├── models/
│   │   ├── GuionIA.ts           # Esquema de guiones generados
│   │   └── SesionTemporal.ts    # Esquema de sesiones
│   ├── routes/
│   │   └── generarGuiones.ts    # Rutas API
│   └── services/
│       ├── geminiService.ts     # Integración con Gemini API
│       └── pedagogicalPrompts.ts # Prompts pedagógicos preestablecidos
├── .env                         # Variables de entorno
├── package.json                 # Dependencias del proyecto
└── tsconfig.json               # Configuración de TypeScript
```

---

## ⚙️ Paso 1: Configuración del Archivo `.env`

Crea un archivo `.env` en la raíz de la carpeta `backend/` con las siguientes variables:

```bash
# Puerto en el que corre el servidor
PORT=3000

# URL de conexión a MongoDB
# Para MongoDB Atlas (recomendado):
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/lumina?retryWrites=true&w=majority

# Para MongoDB local:
# MONGODB_URI=mongodb://localhost:27017/lumina

# API Key de Google Gemini
GOOGLE_GEMINI_API_KEY=tu_api_key_aqui

# Ambiente (development o production)
NODE_ENV=development

# Modelo de Gemini a utilizar
GEMINI_MODEL=gemini-2.0-flash
```

### 🔐 Obtener las API Keys

#### Google Gemini API Key:
1. Ir a [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Crear una nueva API Key
3. Copiar y pegar en el archivo `.env`

#### MongoDB URI:
- **Local**: `mongodb://localhost:27017/lumina`
- **Atlas Cloud**: Obtener desde [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## 📝 Paso 2: Instalar Dependencias

Desde la carpeta `backend/`, ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias especificadas en `package.json`:
- **express**: Framework web
- **mongoose**: ODM para MongoDB
- **typescript**: Lenguaje tipado
- **cors**: Manejo de CORS
- **dotenv**: Carga de variables de entorno
- **@google/generative-ai**: Cliente de Gemini

---

## 🔨 Paso 3: Compilar TypeScript

TypeScript debe compilarse a JavaScript antes de ejecutar:

```bash
npm run build
```

O para compilar en modo observación (automático):

```bash
npm run watch
```

---

## 🗄️ Paso 4: Verificar Conexión a MongoDB

Antes de ejecutar el servidor, verifica que MongoDB esté disponible:

```bash
# Si usas MongoDB local:
mongod

# Si usas MongoDB Atlas, solo asegúrate de que la cadena URI es correcta
```

---

## 🚀 Paso 5: Ejecutar el Backend

### Opción A: Ejecución Simple
```bash
npm start
```

### Opción B: Ejecución en Desarrollo (con reload automático)
```bash
npm run dev
```

**Salida esperada:**
```
Conexión establecida con éxito a MongoDB.
Servidor corriendo en el puerto 3000
```

---

## ✅ Paso 6: Verificar que el Servidor Está Funcionando

### Desde la terminal:
```bash
curl http://localhost:3000/health
```

**Respuesta esperada:**
```json
{
  "status": "ok",
  "timestamp": "2025-07-03T12:34:56.789Z"
}
```

### Desde el navegador:
- Acceder a: `http://localhost:3000/`
- Deberías ver: `{"message":"Hola mundo"}`

---

## 📡 Endpoints Principales

### 1. Health Check
```
GET http://localhost:3000/health
```
Verifica que el servidor esté en línea.

### 2. Generar Guión
```
POST http://localhost:3000/api/generar-guion
```

**Body (JSON):**
```json
{
  "tema": "Fotosíntesis en plantas verdes",
  "tipo": "diapositiva"  // o "infografia"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "datos": {
    "id_sesion": "550e8400-e29b-41d4-a716-446655440000",
    "tema_original": "Fotosíntesis en plantas verdes",
    "guiones": [
      {
        "id_guion": "abc123...",
        "tipo": "diapositiva",
        "contenido": { ... },
        "creado_en": "2025-07-03T12:34:56.789Z"
      }
    ],
    "estado": "en_revision",
    "expira_en": "2025-07-04T12:34:56.789Z"
  }
}
```

---

## 🔄 Flujo Completo de Inicialización

```
1. Cargar variables de entorno (.env)
   ↓
2. Conectar a MongoDB con Mongoose
   ↓
3. Configurar middlewares CORS y JSON parsing
   ↓
4. Registrar rutas de la aplicación
   ↓
5. Registrar middleware de manejo de errores
   ↓
6. Iniciar servidor en puerto 3000
   ↓
7. Servidor listo para recibir solicitudes
```

### Desglose del Código de Inicialización (index.ts)

```typescript
// 1. Cargar variables de entorno
dotenv.config();

// 2. Conectar a MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log('Conexión a MongoDB exitosa'))
  .catch(err => {
    console.error('Error al conectar a MongoDB:', err);
    process.exit(1);
  });

// 3. Configurar middlewares
app.use(cors());                    // Permitir solicitudes cross-origin
app.use(express.json());            // Parsear JSON en request body

// 4. Registrar rutas
app.use('/api', generarGuionesRoutes);

// 5. Rutas de salud
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// 6. Middleware de errores (al final)
app.use(errorHandler);

// 7. Escuchar en puerto
app.listen(port, () => console.log(`Servidor en puerto ${port}`));
```

---

## 🐛 Solución de Problemas Comunes

### Error: `MONGODB_URI no está configurada`
**Solución**: Verifica que el archivo `.env` existe en la carpeta `backend/` y contiene `MONGODB_URI`.

### Error: `Cannot find module 'mongoose'`
**Solución**: Ejecuta `npm install` en la carpeta `backend/`.

### Error: `listen EADDRINUSE: address already in use :::3000`
**Solución**: El puerto 3000 ya está en uso. Cambia `PORT` en `.env` o cierra la aplicación que usa ese puerto:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Error: `API key for Google Gemini not provided`
**Solución**: Verifica que `GOOGLE_GEMINI_API_KEY` esté correcta en `.env`.

### Error: `Connection refused - MongoDB`
**Solución**: 
- Asegúrate de que MongoDB está corriendo localmente (`mongod`)
- O verifica que la URL de MongoDB Atlas es correcta

---

## 📊 Variables de Entorno Completas

```bash
# Aplicación
PORT=3000
NODE_ENV=development

# Base de Datos
MONGODB_URI=mongodb+srv://usuario:pass@cluster.mongodb.net/lumina?retryWrites=true&w=majority

# Google Gemini
GOOGLE_GEMINI_API_KEY=AIzaSy...
GEMINI_MODEL=gemini-2.0-flash

# Opcional - Logging
LOG_LEVEL=debug
```

---

## 🔗 Flujo de Conexión Backend-Frontend

```
Frontend (React)
     ↓ POST /api/generar-guion
     ↓ { tema: "...", tipo: "..." }
     ↓
Backend (Express/Node)
     ↓ Crear sesión en MongoDB
     ↓ Enviar prompt a Google Gemini
     ↓ Recibir respuesta generada
     ↓ Guardar guión en BD
     ↓
Frontend recibe respuesta
     ↓ Renderiza resultados
     ↓ Muestra panel de edición y validación
```

---

## 📚 Modelos de Base de Datos

### SesionTemporal
```typescript
{
  id_sesion: string;          // UUID único
  tema_original: string;      // Tema ingresado por el usuario
  guiones: IGuionIA[];        // Array de guiones generados
  guion_aprobado_id?: string; // ID del guión finalmente aprobado
  estado: 'pendiente' | 'en_revision' | 'aprobado' | 'error';
  creado_en: Date;
  expira_en: Date;            // TTL - Auto-eliminación en 24h
}
```

### GuionIA (subdocumento)
```typescript
{
  id_guion: string;           // UUID único
  tipo: 'diapositiva' | 'infografia';
  contenido: {                // JSON variable según el tipo
    titulo?: string;
    introduccion?: string;
    diapositivas?: [...];
    secciones?: [...];
    ...
  };
  creado_en: Date;
}
```

---

## 🎯 Scripts Disponibles

En `package.json`, están disponibles:

```bash
npm start       # Ejecutar servidor compilado
npm run dev     # Ejecutar en desarrollo con reload
npm run build   # Compilar TypeScript a JavaScript
npm run watch   # Compilar y vigilar cambios
npm run lint    # Verificar código (si está configurado)
```

---

## ✨ Características de Inicialización

1. **Auto-compilación de TypeScript**: Los archivos `.ts` se compilan automáticamente a `.js`
2. **Variables de entorno**: Cargadas automáticamente desde `.env`
3. **Conexión persistente a MongoDB**: Reintentos automáticos
4. **CORS habilitado**: Permite solicitudes desde el frontend
5. **Manejo centralizado de errores**: Todos los errores pasan por middleware
6. **TTL en sesiones**: Eliminación automática de sesiones después de 24 horas
7. **Health checks**: Endpoint para verificar estado del servidor

---

## 📞 Contacto y Soporte

Para más información sobre la configuración, consulta:
- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Google Gemini API](https://ai.google.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

**Versión**: 1.0  
**Última actualización**: 2025-07-03
