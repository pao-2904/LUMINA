import { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Tv, 
  FileText, 
  Terminal, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  ArrowLeft, 
  Zap, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import './App.css';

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

function App() {
  // --- Estados de Formulario ---
  const [tema, setTema] = useState('');
  const [tipo, setTipo] = useState<'diapositiva' | 'infografia'>('diapositiva');
  
  // --- Estados de Control de Flujo ---
  const [step, setStep] = useState<'input' | 'loading' | 'success' | 'error'>('input');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // --- Estados de Respuesta y Consola ---
  const [resultado, setResultado] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  // --- Estado de Salud del Backend ---
  const [serverOnline, setServerOnline] = useState<boolean | null>(null);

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
      }, logIndex === 0 ? 300 : 900); // Imprime el primero rápido y los demás progresivos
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
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tema.trim()) return;

    // Resetear estados e iniciar fase de carga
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
  };

  return (
    <div className="app-container">
      {/* PANEL HOLOGRÁFICO PRINCIPAL */}
      <div className="hologram-panel">
        
        {/* --- PANTALLA 1: FORMULARIO DE CARGA --- */}
        {step === 'input' && (
          <form onSubmit={handleGenerate}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Cpu className="text-purple-400" size={32} style={{ color: '#8b5cf6', filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.6))' }} />
              <h1 className="cyber-title">LUMINA AI</h1>
            </div>
            <p className="cyber-subtitle">
              NÚCLEO DE GENERACIÓN PEDAGÓGICA // ESTADO: <span>ONLINE</span>
            </p>

            {/* Cuadro de texto para pegar contenido */}
            <div className="form-group">
              <label className="cyber-label">
                1. Contenido de la Unidad Didáctica o Tema <span>[Texto libre]</span>
              </label>
              <textarea
                className="cyber-textarea"
                placeholder="Pega aquí el tema, los objetivos o el contenido crudo de tu clase. Ejemplo: 'Concepto de fotosíntesis explicada en 5 pasos secuenciales y didácticos para nivel escolar...'"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                required
              />
            </div>

            {/* Selector de tipo de recurso */}
            <div className="form-group">
              <label className="cyber-label">2. Tipo de recurso pedagógico a estructurar</label>
              <div className="cards-grid">
                
                {/* Opción Diapositivas */}
                <div 
                  className={`cyber-card ${tipo === 'diapositiva' ? 'active' : ''}`}
                  onClick={() => setTipo('diapositiva')}
                >
                  <div className="card-glow-dot"></div>
                  <div className="card-icon-container">
                    <Tv size={24} />
                  </div>
                  <div className="card-info">
                    <h3 className="card-title">DIAPOSITIVAS</h3>
                    <p className="card-description">Secuencia estructurada con conceptos clave, explicaciones breves y notas pedagógicas.</p>
                  </div>
                </div>

                {/* Opción Infografía */}
                <div 
                  className={`cyber-card ${tipo === 'infografia' ? 'active' : ''}`}
                  onClick={() => setTipo('infografia')}
                >
                  <div className="card-glow-dot"></div>
                  <div className="card-icon-container">
                    <FileText size={24} />
                  </div>
                  <div className="card-info">
                    <h3 className="card-title">INFOGRAFÍA</h3>
                    <p className="card-description">Esquema visual sintetizado en bloques de flujo lógico y sugerencia de representaciones gráficas.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Botón de envío */}
            <button 
              type="submit" 
              className="cyber-button"
              disabled={!tema.trim() || serverOnline === false}
            >
              <Sparkles size={18} />
              Disparar Secuencia de Generación
            </button>
          </form>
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
          <div>
            <div className="result-header">
              <div style={{ textAlign: 'left' }}>
                <div className="result-meta-info" style={{ marginBottom: '8px' }}>
                  <span className="badge badge-purple">
                    <Cpu size={10} />
                    Sesión: {resultado.id_sesion.slice(0, 8)}...
                  </span>
                  <span className="badge badge-cyan">
                    <Zap size={10} />
                    Tipo: {resultado.guiones[0]?.tipo}
                  </span>
                  <span className="badge badge-green">
                    <CheckCircle size={10} />
                    Estado: {resultado.estado}
                  </span>
                </div>
                <h2 style={{ color: '#fff', fontSize: '22px', margin: 0, fontFamily: 'Orbitron, sans-serif' }}>
                  {resultado.guiones[0]?.contenido?.titulo}
                </h2>
              </div>
              <button onClick={handleReset} className="cyber-button" style={{ width: 'auto', padding: '10px 16px', fontSize: '12px' }}>
                <ArrowLeft size={14} />
                Nuevo Guion
              </button>
            </div>

            <div className="result-content-container">
              {/* RENDERIZADO SI ES DIAPOSITIVA */}
              {resultado.guiones[0]?.tipo === 'diapositiva' && (
                <div className="slides-container">
                  {/* Introducción */}
                  <div className="info-intro-box" style={{ background: 'rgba(139, 92, 246, 0.05)', borderColor: 'rgba(139, 92, 246, 0.2)' }}>
                    <p style={{ color: '#c084fc', fontStyle: 'italic' }}>
                      <strong>Resumen Pedagógico:</strong> {resultado.guiones[0]?.contenido?.introduccion}
                    </p>
                  </div>

                  {/* Diapositivas */}
                  {resultado.guiones[0]?.contenido?.diapositivas?.map((slide: any, idx: number) => (
                    <div key={idx} className="slide-item">
                      <div className="slide-num">Lámina {slide.numero}</div>
                      <h3 className="slide-title">{slide.titulo}</h3>
                      <p className="slide-text">{slide.contenido_principal}</p>
                      
                      {/* Puntos clave */}
                      <ul className="slide-bullets">
                        {slide.puntos_clave?.map((bullet: string, bIdx: number) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>

                      {/* Nota pedagógica */}
                      <div className="slide-pedagogy">
                        💡 <strong>Nota del Facilitador:</strong> {slide.nota_pedagogica}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* RENDERIZADO SI ES INFOGRAFÍA */}
              {resultado.guiones[0]?.tipo === 'infografia' && (
                <div className="infographic-container">
                  {/* Resumen */}
                  <div className="info-intro-box">
                    <p>
                      <strong>Llamado a la Acción / Introducción:</strong> {resultado.guiones[0]?.contenido?.resumen}
                    </p>
                  </div>

                  {/* Pasos / Secciones */}
                  <div className="timeline-flow">
                    {resultado.guiones[0]?.contenido?.secciones?.map((seccion: any, idx: number) => (
                      <div key={idx} className="timeline-step">
                        <div className="step-number">{seccion.orden}</div>
                        <div className="step-card">
                          <h4 className="step-title">{seccion.encabezado}</h4>
                          <p className="step-desc">{seccion.descripcion}</p>
                          <div className="step-visual-hint">
                            <Sparkles size={14} style={{ color: '#06b6d4' }} />
                            <span><strong>Representación sugerida:</strong> {seccion.dato_grafico}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Información sobre el borrado automático TTL */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '12px' }}>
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
