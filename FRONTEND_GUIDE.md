# Guía Completa: Frontend LUMINA - React

## 📋 Resumen General

El frontend de LUMINA es una aplicación React moderna construida con **Vite**, **TypeScript** y **Lucide React** para iconos. Proporciona una interfaz interactiva para:

1. **Tarea 2.3**: Formulario de carga de datos (DataUploadForm)
2. **Tarea 2.4**: Panel de despliegue con 3 pestañas (ScriptPanel)
3. **Tarea 2.5**: Edición en tiempo real (EditableContent)
4. **Tarea 2.6**: Validador híbrido Aprobar/Rechazar (HybridValidator)

---

## 🏗️ Estructura del Proyecto

```
frontend/
├── src/
│   ├── App.tsx                      # Componente raíz principal
│   ├── App.css                      # Estilos globales
│   ├── main.tsx                     # Punto de entrada
│   ├── index.css                    # Estilos base
│   ├── components/
│   │   ├── DataUploadForm.tsx       # TAREA 2.3: Formulario de carga
│   │   ├── ScriptPanel.tsx          # TAREA 2.4: Panel de despliegue
│   │   ├── EditableContent.tsx      # TAREA 2.5: Edición en tiempo real
│   │   └── HybridValidator.tsx      # TAREA 2.6: Validador híbrido
│   ├── styles/
│   │   ├── DataUploadForm.css       # Estilos del formulario
│   │   ├── ScriptPanel.css          # Estilos del panel
│   │   ├── EditableContent.css      # Estilos de edición
│   │   └── HybridValidator.css      # Estilos del validador
│   ├── hooks/                       # Custom React hooks
│   ├── services/                    # Servicios API
│   ├── pages/                       # Páginas (futuros)
│   └── assets/                      # Imágenes y recursos
├── public/                          # Archivos estáticos
├── vite.config.ts                   # Configuración de Vite
├── tsconfig.json                    # Configuración de TypeScript
├── package.json                     # Dependencias del proyecto
└── index.html                       # HTML principal
```

---

## 🚀 Instalación y Configuración

### Paso 1: Instalar Dependencias

```bash
cd frontend
npm install
```

Esto instalará:
- **react**: Librería base
- **react-dom**: Renderizado en DOM
- **lucide-react**: Iconos SVG
- **vite**: Build tool ultrarrápido
- **typescript**: Lenguaje tipado

### Paso 2: Configurar Variables de Entorno

Crea un archivo `.env` en la raíz de `frontend/`:

```bash
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=LUMINA AI
```

---

## 🎨 Componentes Principales

### 1️⃣ DataUploadForm (Tarea 2.3)

**Propósito**: Formulario limpio donde usuarios pegan contenido de unidades didácticas.

**Props:**
```typescript
interface DataUploadFormProps {
  onSubmit: (tema: string, tipo: 'diapositiva' | 'infografia') => void;
  loading: boolean;
  serverOnline: boolean | null;
}
```

**Características:**
- Textarea amplio para pegar contenido
- Selector visual entre Diapositivas e Infografía
- Botón para disparar generación
- Validación de formulario
- Indicador de estado del servidor

**Ubicación**: [src/components/DataUploadForm.tsx](../src/components/DataUploadForm.tsx)

---

### 2️⃣ ScriptPanel (Tarea 2.4)

**Propósito**: Panel de despliegue con 3 pestañas independientes.

**Pestañas:**
1. **Presentación** (📊): Muestra diapositivas generadas por IA
2. **Infografía** (📈): Muestra flujos y esquemas visuales
3. **Cartilla Interactiva** (📚): Panel de información de sesión

**Props:**
```typescript
interface ScriptPanelProps {
  guiones: GuionContent[];
  sesionId: string;
  expiraEn: string;
  onEdit: (guionId: string) => void;
  onApprove: (guionId: string) => void;
  onReject: (guionId: string) => void;
  onDelete: (guionId: string) => void;
}
```

**Características:**
- Sistema de pestañas dinámico
- Renderizado condicionado según tipo de guión
- Botones Aprobar/Rechazar integrados
- Información de expiración de sesión

**Ubicación**: [src/components/ScriptPanel.tsx](../src/components/ScriptPanel.tsx)

---

### 3️⃣ EditableContent (Tarea 2.5)

**Propósito**: Interfaz interactiva para editar contenido generado en tiempo real.

**Modos:**
- **Modo Lectura**: Visualización limpia del contenido
- **Modo Edición**: Campos textuales para modificar cada elemento

**Props:**
```typescript
interface EditableContentProps {
  contenido: Record<string, any>;
  tipo: 'diapositiva' | 'infografia';
  onSave: (nuevoContenido: Record<string, any>) => void;
  onCancel: () => void;
}
```

**Características:**
- Toggle Editar/Guardar/Cancelar
- Edición de campos individuales
- Manejo de arrays (bullets, secciones)
- Preservación de estructura JSON
- Botones deshabilitados hasta confirmar cambios

**Ubicación**: [src/components/EditableContent.tsx](../src/components/EditableContent.tsx)

---

### 4️⃣ HybridValidator (Tarea 2.6)

**Propósito**: Implementar el validador híbrido que controla el avance en la aplicación.

**Lógica de Bloqueo:**
```
BLOQUEADO: Hay al menos un guion en estado "pendiente" o "rechazado"
DESBLOQUEADO: TODOS los guiones están en estado "aprobado"
```

**Props:**
```typescript
interface HybridValidatorProps {
  guiones: GuionValidation[];
  onApprove: (id_guion: string) => void;
  onReject: (id_guion: string) => void;
  bloqueado: boolean;
  razonBloqueo?: string;
}
```

**Características:**
- Visualización del estado de cada guion
- Contadores: Aprobados/Pendientes/Rechazados
- Botones Aprobar/Rechazar con lógica de deshabilitación
- Panel informativo si está bloqueado
- Botón "Proceder" solo si está desbloqueado

**Estados Visuales:**
- 🔴 BLOQUEADO: Sistema impide avance
- 🟢 DESBLOQUEADO: Listo para siguiente fase
- 🟡 EN REVISIÓN: Pendiente de completar validación

**Ubicación**: [src/components/HybridValidator.tsx](../src/components/HybridValidator.tsx)

---

## 🔄 Flujo de Datos en la Aplicación

```
┌─────────────────────────────────────────────────────┐
│ 1. Usuario carga contenido (DataUploadForm)         │
│    tema: "Fotosíntesis"                             │
│    tipo: "diapositiva"                              │
└──────────────────┬──────────────────────────────────┘
                   │ onSubmit()
                   ↓
┌─────────────────────────────────────────────────────┐
│ 2. App.tsx envía al backend (POST /api/generar-guion)
└──────────────────┬──────────────────────────────────┘
                   │ Respuesta con guiones
                   ↓
┌─────────────────────────────────────────────────────┐
│ 3. Inicializa guionesConEstado con estado "pendiente"
└──────────────────┬──────────────────────────────────┘
                   │ Renderiza HybridValidator
                   ↓
┌─────────────────────────────────────────────────────┐
│ 4. Usuario revisa y edita (EditableContent)         │
│    onSave() → estado = "pendiente"                  │
└──────────────────┬──────────────────────────────────┘
                   │ Usuario elige Aprobar/Rechazar
                   ↓
┌─────────────────────────────────────────────────────┐
│ 5. HybridValidator - Cambio de estado               │
│    handleApproveGuion() → estado = "aprobado"       │
│    handleRejectGuion() → estado = "rechazado"       │
└──────────────────┬──────────────────────────────────┘
                   │ Si TODOS aprobados → DESBLOQUEADO
                   ↓
┌─────────────────────────────────────────────────────┐
│ 6. Mostrar botón "Proceder a generación final"      │
└─────────────────────────────────────────────────────┘
```

---

## 💾 Gestión de Estado

El estado se maneja en `App.tsx` usando React hooks:

```typescript
// Datos del guión con estado
const [guionesConEstado, setGuionesConEstado] = useState<GuionConEstado[]>([]);

// Seguimiento de edición
const [guionEditandose, setGuionEditandose] = useState<string | null>(null);

// Control de bloqueo
const bloqueado = guionesConEstado.some(g => 
  g.estado === 'pendiente' || g.estado === 'rechazado'
);
```

**Acciones disponibles:**
- `handleApproveGuion(id)`: Cambiar estado a "aprobado"
- `handleRejectGuion(id)`: Cambiar estado a "rechazado"
- `handleEditGuion(id, contenido)`: Guardar cambios y revertir a "pendiente"
- `handleCancelEdit()`: Cancelar edición sin guardar

---

## 🎨 Temas y Estilos

Todos los componentes utilizan un tema **Cyberpunk/Neon** consistente:

**Paleta de Colores:**
```css
--primary: #8b5cf6 (Púrpura)
--secondary: #06b6d4 (Cian)
--accent: #10b981 (Verde)
--error: #ef4444 (Rojo)
--warning: #fbbf24 (Naranja)
--background: #0f172a (Azul oscuro)
--text: #e0e7ff (Blanco/gris claro)
```

**Fuentes:**
- Títulos: `Orbitron` (monospace)
- Cuerpo: `Courier New` (monospace)
- UI: Sistema (sans-serif)

---

## 🚀 Ejecución

### Desarrollo (con hot reload)
```bash
npm run dev
```

Salida esperada:
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Build Producción
```bash
npm run build
```

Esto genera carpeta `dist/` con archivos optimizados.

### Preview de Build
```bash
npm run preview
```

---

## 📱 Pantallas Principales

### Pantalla 1: Formulario de Entrada
- Textarea amplo para contenido
- Selector visual de tipo de recurso
- Botón de envío con feedback visual
- Indicador de estado del servidor

### Pantalla 2: Carga/Procesamiento
- Animación de spinner
- Terminal con logs en tiempo real
- Simulación del proceso de IA

### Pantalla 3: Resultados y Validación
- **Panel Validador Híbrido**: Muestra estado de cada guión
- **ScriptPanel**: 3 pestañas de contenido
- **EditableContent**: Interfaz de edición interactiva
- **Botones Aprobar/Rechazar**: Control de flujo

### Pantalla 4: Error
- Mensaje de error claro
- Botón para reintentar

---

## 🔗 Comunicación con Backend

### Endpoint: POST /api/generar-guion

**Request:**
```javascript
{
  "tema": "Fotosíntesis en plantas",
  "tipo": "diapositiva"  // o "infografia"
}
```

**Response (Exitosa):**
```javascript
{
  "success": true,
  "datos": {
    "id_sesion": "uuid-aqui",
    "tema_original": "...",
    "guiones": [
      {
        "id_guion": "uuid",
        "tipo": "diapositiva",
        "contenido": { /* Estructura JSON */ },
        "creado_en": "ISO-8601"
      }
    ],
    "estado": "en_revision",
    "expira_en": "ISO-8601"
  }
}
```

---

## 🐛 Debugging

### Habilitar logs en consola
```typescript
// En App.tsx
console.log('guionesConEstado:', guionesConEstado);
console.log('bloqueado:', bloqueado);
```

### React Developer Tools
Instala la extensión [React DevTools](https://react-devtools-tutorial.vercel.app/) en tu navegador.

### Network Tab
- Abre DevTools (F12)
- Ve a Network
- Inspecciona requests a `http://localhost:3000/api/`

---

## 🚨 Validaciones Principales

### DataUploadForm
- ✅ Tema no vacío
- ✅ Servidor disponible
- ✅ Tipo seleccionado

### HybridValidator
- ✅ Todos los guiones deben estar en "aprobado" para desbloquear
- ✅ No permitir Aprobar si hay cambios sin guardar
- ✅ Mostrar contador de estados

### EditableContent
- ✅ Preservar estructura de datos
- ✅ Validar que campos no queden vacíos
- ✅ Mantener tipos de dato correctos

---

## 📚 Scripts NPM

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Previsualizar build
npm run lint     # Verificar código (opcional)
```

---

## 🔐 Seguridad

- ✅ CORS configurado en backend
- ✅ Sanitización de inputs
- ✅ Sesiones con TTL (24h)
- ✅ No almacenar datos sensibles en localStorage
- ✅ HTTPS recomendado en producción

---

## 📈 Performance

- 🚀 Vite proporciona hot reload instantáneo
- ⚡ Code splitting automático
- 🔥 Lazy loading de componentes (futuro)
- 📦 Tamaño optimizado con tree-shaking

---

## 🎯 Integración Frontend-Backend

Para que el frontend y backend se comuniquen correctamente:

1. **Backend corriendo**: `npm start` en `backend/`
2. **Frontend corriendo**: `npm run dev` en `frontend/`
3. **URL del backend**: `http://localhost:3000`
4. **URL del frontend**: `http://localhost:5173`
5. **CORS**: Ya configurado en backend

---

## 🔍 Ejemplo Completo de Uso

```typescript
// 1. Usuario ingresa tema
"Proceso de fotosíntesis"

// 2. Selecciona tipo
"diapositiva"

// 3. Hace clic en "Disparar Secuencia"
// App.tsx → handleGenerate()

// 4. Respuesta del servidor
{
  guiones: [{
    id_guion: "abc123",
    tipo: "diapositiva",
    contenido: {
      diapositivas: [...]
    }
  }]
}

// 5. Estado se inicializa
guionesConEstado = [{
  ...guion,
  estado: "pendiente",  // Espera validación
  cambios_pendientes: false
}]

// 6. Usuario ve HybridValidator
// - Guión #1: PENDIENTE (amarillo)
// - Botones: Aprobar / Rechazar

// 7. Usuario edita (EditableContent)
// - Cambia contenido
// - Hace clic en "Guardar Cambios"
// - Estado vuelve a "pendiente"

// 8. Usuario aprueba
// - handleApproveGuion()
// - Estado = "aprobado" (verde)
// - bloqueado = false (DESBLOQUEADO)

// 9. Mostrar botón "Proceder"
```

---

## 📞 Recursos

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Lucide React Icons](https://lucide.dev/)

---

**Versión**: 1.0  
**Última actualización**: 2025-07-03  
**Autor**: Equipo LUMINA
