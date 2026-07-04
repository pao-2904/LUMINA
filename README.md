# LUMINA2 - Arquitectura Limpia (Fullstack TypeScript)

Este es el punto de partida del proyecto **LUMINA2**. La estructura está dividida de forma limpia en dos componentes independientes: un Backend desarrollado en Node.js/Express y un Frontend desarrollado en React/Vite.

---

## 🛠️ Tecnologías y Entornos

### Backend
- **Core**: Node.js & Express v5
- **Lenguaje**: TypeScript
- **Entorno de desarrollo**: `ts-node-dev` (con recarga en vivo / live-reload)
- **Puerto por defecto**: `3000`

### Frontend
- **Core**: React 18 & Vite
- **Lenguaje**: TypeScript
- **Puerto por defecto**: `5173` (Vite)

---

## 📁 Estructura del Software

El proyecto sigue patrones de arquitectura limpia y escalable:

```text
LUMINA2/
├── backend/                  # Servidor de API
│   ├── src/
│   │   ├── controllers/      # Lógica de negocio de las peticiones
│   │   ├── middlewares/      # Middlewares de Express (CORS, validaciones, logs, etc.)
│   │   ├── models/           # Interfaces y tipos de datos de TypeScript
│   │   ├── routes/           # Rutas del servidor Express
│   │   └── index.ts          # Punto de entrada (Configura CORS, JSON parsing, puerto)
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                 # Interfaz de Usuario (UI)
│   ├── src/
│   │   ├── assets/           # Imágenes y recursos estáticos
│   │   ├── components/       # Componentes de React reutilizables (Botones, inputs, layout, etc.)
│   │   ├── hooks/            # Custom hooks personalizados
│   │   ├── pages/            # Vistas principales de la aplicación (Home, Login, Dashboard, etc.)
│   │   ├── services/         # Clientes e integraciones con el Backend / APIs externas
│   │   ├── styles/           # Archivos CSS globales y temas visuales
│   │   ├── App.tsx           # Componente principal de React
│   │   └── main.tsx          # Punto de entrada de Vite
│   ├── package.json
│   └── vite.config.ts
│
└── .gitignore                # Archivo global de exclusión para Git
```

---

## 🚀 Inicio Rápido

### 1. Configuración del Backend
```bash
cd backend
npm install
# Crear archivo .env con variables de entorno
npm run dev
```
**Backend disponible en**: `http://localhost:3000`

**Verificar estado**:
```bash
curl http://localhost:3000/health
```

### 2. Configuración del Frontend
```bash
cd frontend
npm install
npm run dev
```
**Frontend disponible en**: `http://localhost:5173` (o la URL mostrada en consola)

---

## 📚 Guías Detalladas

- **[BACKEND_INIT_GUIDE.md](./BACKEND_INIT_GUIDE.md)** - Guía completa de inicialización del backend
  - Configuración de variables de entorno
  - Instalación de dependencias
  - Estructuras de base de datos
  - Endpoints principales
  - Solución de problemas

- **[FRONTEND_GUIDE.md](./FRONTEND_GUIDE.md)** - Guía del frontend React
  - Componentes principales (Tareas 2.3 - 2.6)
  - Gestión de estado
  - Estilos y temas
  - Comunicación con backend
  - Debugging

---

## 🎯 Tareas Completadas (Frontend)

### ✅ Tarea 2.3: Formulario de Carga de Datos
**Componente**: `DataUploadForm.tsx`
- Textarea amplio para pegar contenido de unidades didácticas
- Selector visual entre Diapositivas e Infografía
- Botón para disparar la generación al servidor
- Validación de formulario
- Indicador de estado del servidor

### ✅ Tarea 2.4: Panel Visual de Despliegue
**Componente**: `ScriptPanel.tsx`
- Panel de resultados con 3 pestañas independientes:
  1. **Presentación** (📊) - Diapositivas generadas
  2. **Infografía** (📈) - Esquemas y flujos visuales
  3. **Cartilla Interactiva** (📚) - Información de sesión
- Renderizado automático según tipo de guión
- Información de expiración de sesión (TTL de 24h)

### ✅ Tarea 2.5: Edición en Tiempo Real
**Componente**: `EditableContent.tsx`
- Modo lectura: visualización limpia del contenido
- Modo edición: campos interactivos para modificación
- Toggle Editar/Guardar/Cancelar
- Edición de:
  - Títulos y contenido principal
  - Puntos clave (bullets)
  - Notas pedagógicas
  - Secciones de infografía
- Preservación de estructura JSON

### ✅ Tarea 2.6: Validador Híbrido
**Componente**: `HybridValidator.tsx`
- Control humano implementado: botones Aprobar/Rechazar
- **Lógica de bloqueo**: 
  - ✅ BLOQUEADO si hay guiones pendientes o rechazados
  - 🟢 DESBLOQUEADO solo si todos están aprobados
- Estados visuales:
  - 🔴 BLOQUEADO (rojo)
  - 🟡 EN REVISIÓN (amarillo)
  - 🟢 DESBLOQUEADO (verde)
- Contadores: Aprobados/Pendientes/Rechazados
- Botón "Proceder a generación final" solo disponible cuando está desbloqueado

---

## 🔌 Configuración Requerida

### Backend (.env)
```bash
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/lumina
GOOGLE_GEMINI_API_KEY=tu_api_key_aqui
GEMINI_MODEL=gemini-2.0-flash
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=LUMINA AI
```

---

## 📡 Flujo de Datos

```
Frontend (Tarea 2.3)         Backend           Gemini API
     │                          │                  │
     ├─ POST /api/generar-guion→│                  │
     │                          ├─ prompt ────────→│
     │                          │                  │
     │                          │←─── respuesta ───┤
     │                          │                  │
     │←─ guión generado ────────┤                  │
     │
     └─→ Tarea 2.4: ScriptPanel (3 pestañas)
         │
         └─→ Tarea 2.5: EditableContent
             │
             └─→ Tarea 2.6: HybridValidator
                 └─ Aprobar/Rechazar
```

---

## 🛠️ Herramientas Desarrollador

### Backend
- **TypeScript**: Lenguaje tipado
- **Express**: Servidor HTTP
- **Mongoose**: ODM para MongoDB
- **@google/generative-ai**: Cliente Gemini

### Frontend
- **React 18**: Librería UI
- **Vite**: Build tool
- **TypeScript**: Lenguaje tipado
- **Lucide React**: Iconos SVG

---

## 🔄 Ciclo de Desarrollo

1. **Usuarios** escriben contenido en formulario (Tarea 2.3)
2. **Servidor** genera guiones usando Gemini IA
3. **Frontend** muestra resultados en 3 pestañas (Tarea 2.4)
4. **Expertos** editan contenido en tiempo real (Tarea 2.5)
5. **Sistema** valida con aprobación/rechazo (Tarea 2.6)
6. **Bloqueo** impide avance si hay pendientes
7. **Desbloqueo** permite generación final cuando todos aprueban

---

## 📌 Control de Versiones

El repositorio Git está inicializado en la raíz del proyecto. Los archivos temporales (`node_modules`, `dist/`, `.env`, logs) están excluidos globalmente mediante `.gitignore`.
