import { useState } from 'react';
import { Cpu, Tv, FileText, Sparkles } from 'lucide-react';
import '../styles/DataUploadForm.css';

interface DataUploadFormProps {
  onSubmit: (tema: string, tipo: 'diapositiva' | 'infografia') => void;
  loading: boolean;
  serverOnline: boolean | null;
}

export const DataUploadForm = ({ onSubmit, loading, serverOnline }: DataUploadFormProps) => {
  const [tema, setTema] = useState('');
  const [tipo, setTipo] = useState<'diapositiva' | 'infografia'>('diapositiva');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tema.trim()) return;
    onSubmit(tema, tipo);
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      {/* Header */}
      <div className="form-header">
        <div className="header-title">
          <Cpu className="header-icon" size={32} />
          <h1 className="cyber-title">LUMINA AI</h1>
        </div>
        <p className="cyber-subtitle">
          NÚCLEO DE GENERACIÓN PEDAGÓGICA // ESTADO: <span>ONLINE</span>
        </p>
      </div>

      {/* Textarea para contenido */}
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
          disabled={loading}
          rows={10}
        />
        <p className="helper-text">{tema.length} caracteres</p>
      </div>

      {/* Selector de tipo de recurso */}
      <div className="form-group">
        <label className="cyber-label">2. Tipo de recurso pedagógico a estructurar</label>
        <div className="cards-grid">
          
          {/* Diapositivas */}
          <div 
            className={`cyber-card ${tipo === 'diapositiva' ? 'active' : ''}`}
            onClick={() => !loading && setTipo('diapositiva')}
            style={{ cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1 }}
          >
            <div className="card-glow-dot"></div>
            <div className="card-icon-container">
              <Tv size={24} />
            </div>
            <div className="card-info">
              <h3 className="card-title">DIAPOSITIVAS</h3>
              <p className="card-description">
                Secuencia estructurada con conceptos clave, explicaciones breves y notas pedagógicas.
              </p>
            </div>
          </div>

          {/* Infografía */}
          <div 
            className={`cyber-card ${tipo === 'infografia' ? 'active' : ''}`}
            onClick={() => !loading && setTipo('infografia')}
            style={{ cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1 }}
          >
            <div className="card-glow-dot"></div>
            <div className="card-icon-container">
              <FileText size={24} />
            </div>
            <div className="card-info">
              <h3 className="card-title">INFOGRAFÍA</h3>
              <p className="card-description">
                Esquema visual sintetizado en bloques de flujo lógico y sugerencia de representaciones gráficas.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Botón de envío */}
      <button 
        type="submit" 
        className="cyber-button"
        disabled={!tema.trim() || serverOnline === false || loading}
      >
        <Sparkles size={18} />
        {loading ? 'PROCESANDO...' : 'Disparar Secuencia de Generación'}
      </button>

      {/* Estado del servidor */}
      {serverOnline === false && (
        <div className="error-banner">
          ⚠️ No se puede conectar al servidor. Asegúrate de que el backend está corriendo en http://localhost:3000
        </div>
      )}
    </form>
  );
};
