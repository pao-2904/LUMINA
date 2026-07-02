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

## 🚀 Instrucciones de Inicio

Para ejecutar ambos entornos de desarrollo de manera local en el computador:

### 1. Iniciar el Servidor Backend
Accede a la carpeta `backend/` e inicia el servidor de desarrollo:
```bash
cd backend
npm run dev
```
*El backend escuchará en `http://localhost:3000`.*
*Puedes validar su estado en la ruta de salud: `http://localhost:3000/health`.*

### 2. Iniciar el Servidor Frontend
Accede a la carpeta `frontend/` e inicia el entorno visual:
```bash
cd frontend
npm run dev
```
*El frontend se ejecutará en la dirección indicada por la consola (generalmente `http://localhost:5173`).*

---

## 📌 Control de Versiones

El repositorio Git está inicializado en la raíz del proyecto. Los archivos temporales (`node_modules`, `dist/`, `.env`, logs y configuraciones de editores) están excluidos globalmente mediante el archivo `.gitignore` en la raíz.
