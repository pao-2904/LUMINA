import { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  ArrowLeft, 
  Zap, 
  Sparkles,
  RefreshCw,
  Cpu
} from 'lucide-react';
import './App.css';
import { DataUploadForm } from './components/DataUploadForm';
import { ScriptPanel } from './components/ScriptPanel';
import { EditableContent } from './components/EditableContent';
import { HybridValidator } from './components/HybridValidator';

// Mensajes de log simulados para mostrar en la consola terminal interactiva de carga
const LOGS_SIMULADOS = [
  '⚡ [CONEXIÓN] Inicializando protocolo de canal seguro con el servidor Lumina...',
  '⚙️ [BASE DE DATOS] Conectando a Mongoose y reservando identificador de sesión...',
  '📝 [BASE DE DATOS] Registro creado en la colección "sesiones" [Estado: PENDIENTE]...',
  '🧠 [INTELIGENCIA ARTIFICIAL] Extrayendo variables didácticas y aplicando directrices instruccionales...',
  '📤 [INTELIGENCIA ARTIFICIAL] Transmitiendo prompt pedagógico estructurado a Google Gemini...',
  '🤖 [API GEMINI] Invocando modelo "gemini-2.0-flash" con JSON Schema restrictivo...',
  '📥 [API GEMINI] Recibiendo y parseando respuesta estructurada del modelo generativo...',
  '💾 [BASE DE DATOS] Insertando GuionIA en subdocumento y actualizando estado a [Estado: EN_REVISION]...',
  '✨ [CONEXIÓN] Transmisión de guion pedagógico finalizada con éxito. Renderizando visualmente...'
];

interface GuionConEstado {
  id_guion: string;
  tipo: 'diapositiva' | 'infografia';
  contenido: Record<string, any>;
  creado_en: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  editando?: boolean;
  cambios_pendientes?: boolean;
}

function App() {
  // --- Estados de Formulario ---
  const [tema, setTema] = useState('');
  const [tipo, setTipo] = useState<'diapositiva' | 'infografia'>('diapositiva');
  
  // --- Estados de Control de Flujo ---
  const [step, setStep] = useState<'input' | 'loading' | 'success' | 'error'>('input');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // --- Estados de Respuesta y Consola ---
  const [resultado, setResultado] = useState<any>(null);
  const [guionesConEstado, setGuionesConEstado] = useState<GuionConEstado[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  // --- Estado de Salud del Backend ---
  const [serverOnline, setServerOnline] = useState<boolean | null>(null);

  // --- Estado de Edición ---
  const [guionEditandose, setGuionEditandose] = useState<string | null>(null);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // 1. Verificar la salud del backend al cargar la app
  useEffect(() => {
    fetch('http://localhost:3000/health')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'ok') {
          setServerOnline(true);
        } else {
          setServerOnline(false);
        }
      })
      .catch(() => setServerOnline(false));
  }, []);

  // 2. Controlar la impresión de logs progresiva en la terminal durante la carga
  useEffect(() => {
    if (step === 'loading' && logIndex < LOGS_SIMULADOS.length) {
      const interval = setTimeout(() => {
        setLogs(prev => [...prev, LOGS_SIMULADOS[logIndex]]);
        setLogIndex(prev => prev + 1);
      }, logIndex === 0 ? 300 : 900);
      return () => clearTimeout(interval);
    }
  }, [step, logIndex]);

  // 3. Mantener el scroll al final de la terminal de logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // 4. Enviar los datos al Servidor Backend
  const handleGenerate = async (tema: string, tipo: 'diapositiva' | 'infografia') => {
    if (!tema.trim()) return;

    // Resetear estados e iniciar fase de carga
    setTema(tema);
    setTipo(tipo);
    setLogs([]);
    setLogIndex(0);
    setStep('loading');
    setErrorMsg(null);
    setResultado(null);

    try {
      const response = await fetch('http://localhost:3000/api/generar-guion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tema, tipo })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Ocurrió un fallo en la generación del guion.');
      }

      // Esperar un momento breve para que termine la animación de logs si es muy rápido
      setTimeout(() => {
        setResultado(data.datos);
        
        // Inicializar los guiones con estado "pendiente"
        const guionesConEstadoInit: GuionConEstado[] = (data.datos.guiones || []).map((guion: any) => ({
          ...guion,
          estado: 'pendiente' as const,
          editando: false,
          cambios_pendientes: false
        }));
        
        setGuionesConEstado(guionesConEstadoInit);
        setStep('success');
      }, 1500);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error de conexión con el servidor.');
      setStep('error');
    }
  };

  const handleReset = () => {
    setTema('');
    setStep('input');
    setResultado(null);
    setErrorMsg(null);
    setGuionesConEstado([]);
    setGuionEditandose(null);
  };

  // Funciones para la validación híbrida
  const handleApproveGuion = (id_guion: string) => {
    setGuionesConEstado(prev =>
      prev.map(g =>
        g.id_guion === id_guion
          ? { ...g, estado: 'aprobado' as const, cambios_pendientes: false }
          : g
      )
    );
  };

  const handleRejectGuion = (id_guion: string) => {
    setGuionesConEstado(prev =>
      prev.map(g =>
        g.id_guion === id_guion
          ? { ...g, estado: 'rechazado' as const, cambios_pendientes: false }
          : g
      )
    );
  };

  const handleEditGuion = (id_guion: string, nuevoContenido: Record<string, any>) => {
    setGuionesConEstado(prev =>
      prev.map(g =>
        g.id_guion === id_guion
          ? {
              ...g,
              contenido: nuevoContenido,
              estado: 'pendiente' as const,
              cambios_pendientes: false,
              editando: false
            }
          : g
      )
    );
    setGuionEditandose(null);
  };

  const handleCancelEdit = () => {
    setGuionEditandose(null);
  };

  // Calcular si está bloqueado
  const bloqueado = guionesConEstado.some(g => g.estado === 'pendiente' || g.estado === 'rechazado');

  return (
    <div className="app-container">
      {/* PANEL HOLOGRÁFICO PRINCIPAL */}
      <div className="hologram-panel">
        
        {/* --- PANTALLA 1: FORMULARIO DE CARGA --- */}
        {step === 'input' && (
          <DataUploadForm 
            onSubmit={handleGenerate}
            loading={false}
            serverOnline={serverOnline}
          />
        )}

        {/* --- PANTALLA 2: PROCESAMIENTO / CARGA --- */}
        {step === 'loading' && (
          <div className="loading-view">
            {/* Animación de Anillos de Carga */}
            <div className="spinner-outer">
              <div className="spinner-ring"></div>
              <div className="spinner-ring-inner"></div>
              <div className="spinner-core">
                <Cpu size={32} />
              </div>
            </div>

            <div className="loading-text">
              PROCESANDO NÚCLEO COGNITIVO
            </div>

            {/* Consola Terminal interactiva */}
            <div className="terminal-console">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(139, 92, 246, 0.2)', paddingBottom: '6px', marginBottom: '12px' }}>
                <Terminal size={14} style={{ color: '#06b6d4' }} />
                <span style={{ fontSize: '11px', textTransform: 'uppercase', fontFamily: 'Orbitron, monospace', color: '#06b6d4' }}>Terminal // Gemini AI Logger</span>
              </div>
              {logs.map((log, index) => (
                <div key={index} className="terminal-line">
                  <span className="time">[{new Date().toLocaleTimeString()}]</span> {log}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>
          </div>
        )}

        {/* --- PANTALLA 3: MUESTRA DE RESULTADOS --- */}
        {step === 'success' && resultado && (
          <div className="success-view">
            {/* Encabezado de resultados */}
            <div className="result-header">
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div className="result-meta-info" style={{ marginBottom: '8px' }}>
                  <span className="badge badge-purple">
                    <Cpu size={10} />
                    Sesión: {resultado.id_sesion.slice(0, 8)}...
                  </span>
                  <span className="badge badge-cyan">
                    <Zap size={10} />
                    Tipo: {guionesConEstado[0]?.tipo}
                  </span>
                </div>
                <h2 style={{ color: '#fff', fontSize: '22px', margin: 0, fontFamily: 'Orbitron, sans-serif' }}>
                  Panel de Resultados - Edición y Validación
                </h2>
              </div>
              <button onClick={handleReset} className="cyber-button" style={{ width: 'auto', padding: '10px 16px', fontSize: '12px' }}>
                <ArrowLeft size={14} />
                Nuevo Guion
              </button>
            </div>

            {/* Validador Híbrido */}
            <div style={{ marginBottom: '24px' }}>
              <HybridValidator
                guiones={guionesConEstado}
                onApprove={handleApproveGuion}
                onReject={handleRejectGuion}
                bloqueado={bloqueado}
                razonBloqueo={bloqueado ? 'Hay guiones pendientes o rechazados' : undefined}
              />
            </div>

            {/* Panel de Edición o Visualización */}
            {guionEditandose ? (
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ color: '#e0e7ff', marginBottom: '16px' }}>Editar Guion</h3>
                <EditableContent
                  contenido={guionesConEstado[0]?.contenido}
                  tipo={guionesConEstado[0]?.tipo}
                  onSave={(nuevoContenido) => handleEditGuion(guionesConEstado[0]?.id_guion, nuevoContenido)}
                  onCancel={handleCancelEdit}
                />
              </div>
            ) : (
              <ScriptPanel
                guiones={guionesConEstado}
                sesionId={resultado.id_sesion}
                expiraEn={resultado.expira_en}
                onEdit={(guionId) => setGuionEditandose(guionId)}
                onApprove={handleApproveGuion}
                onReject={handleRejectGuion}
                onDelete={() => {}}
              />
            )}

            {/* Información sobre el borrado automático TTL */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '12px', marginTop: '20px' }}>
              <Clock size={12} />
              <span>Esta sesión expirará de forma segura en: {new Date(resultado.expira_en).toLocaleString()}</span>
            </div>
          </div>
        )}

        {/* --- PANTALLA 4: ERROR --- */}
        {step === 'error' && (
          <div style={{ padding: '30px 0' }}>
            <AlertCircle size={64} style={{ color: '#ef4444', marginBottom: '20px', filter: 'drop-shadow(0 0 10px rgba(239, 68, 68, 0.4))' }} />
            <h2 style={{ color: '#fff', marginBottom: '12px', fontFamily: 'Orbitron, sans-serif' }}>FALLO DE CONEXIÓN</h2>
            <p style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '16px', borderRadius: '10px', maxWidth: '500px', margin: '0 auto 30px', fontSize: '14.5px', lineHeight: '1.5' }}>
              {errorMsg}
            </p>
            <button onClick={handleReset} className="cyber-button" style={{ width: 'auto', margin: '0 auto' }}>
              <RefreshCw size={14} />
              Reintentar Operación
            </button>
          </div>
        )}

      </div>

      {/* FOOTER DEL SISTEMA */}
      <footer className="app-footer">
        <div className={`status-dot ${serverOnline === true ? 'online' : ''}`}></div>
        <span>
          {serverOnline === null && 'COMPROBANDO ESTADO DEL NÚCLEO...'}
          {serverOnline === true && 'CONECTADO AL SERVIDOR LUMINA-CORE'}
          {serverOnline === false && 'ERROR: LUMINA-CORE OFFLINE (¿Corriste el backend?)'}
        </span>
      </footer>
    </div>
  );
}

export default App;
