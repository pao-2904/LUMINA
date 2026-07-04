import { useState } from 'react';
import { FileText, Sparkles, BookOpen, CheckCircle, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import '../styles/ScriptPanel.css';

interface GuionContent {
  id_guion: string;
  tipo: 'diapositiva' | 'infografia';
  contenido: Record<string, any>;
  creado_en: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  editando?: boolean;
  cambios_pendientes?: boolean;
}

interface ScriptPanelProps {
  guiones: GuionContent[];
  sesionId: string;
  expiraEn: string;
  onEdit: (guionId: string, nuevoContenido: Record<string, any>) => void;
  onApprove: (guionId: string) => void;
  onReject: (guionId: string) => void;
  onDelete: (guionId: string) => void;
}

export const ScriptPanel = ({
  guiones,
  sesionId,
  expiraEn,
  onEdit,
  onApprove,
  onReject,
  onDelete,
}: ScriptPanelProps) => {
  const [tabActiva, setTabActiva] = useState<'presentacion' | 'infografia' | 'cartilla'>('presentacion');
  const [editandoContenido, setEditandoContenido] = useState<Record<string, any> | null>(null);

  // Obtener el primer guion (en una aplicación real, podría haber múltiples)
  const guion = guiones[0];

  if (!guion) {
    return <div className="script-panel empty">No hay guiones disponibles</div>;
  }

  const renderizarDiapositivas = (contenido: Record<string, any>) => {
    return (
      <div className="diapositivas-container">
        {/* Introducción */}
        {contenido.introduccion && (
          <div className="info-box intro-box">
            <p style={{ color: '#c084fc', fontStyle: 'italic' }}>
              <strong>📌 Resumen Pedagógico:</strong> {contenido.introduccion}
            </p>
          </div>
        )}

        {/* Diapositivas */}
        {contenido.diapositivas && contenido.diapositivas.map((slide: any, idx: number) => (
          <div key={idx} className="slide-item">
            <div className="slide-header">
              <div className="slide-num">Lámina {slide.numero || idx + 1}</div>
              <h3 className="slide-title">{slide.titulo}</h3>
            </div>

            <div className="slide-body">
              <p className="slide-text">{slide.contenido_principal}</p>

              {/* Puntos clave */}
              {slide.puntos_clave && slide.puntos_clave.length > 0 && (
                <div className="slide-section">
                  <strong>📍 Puntos Clave:</strong>
                  <ul className="slide-bullets">
                    {slide.puntos_clave.map((bullet: string, bIdx: number) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nota pedagógica */}
              {slide.nota_pedagogica && (
                <div className="slide-pedagogy">
                  <strong>💡 Nota del Facilitador:</strong> {slide.nota_pedagogica}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderizarInfografia = (contenido: Record<string, any>) => {
    return (
      <div className="infografia-container">
        {/* Resumen */}
        {contenido.resumen && (
          <div className="info-box">
            <p>
              <strong>📢 Llamado a la Acción / Introducción:</strong> {contenido.resumen}
            </p>
          </div>
        )}

        {/* Secciones / Timeline */}
        {contenido.secciones && (
          <div className="timeline-flow">
            {contenido.secciones.map((seccion: any, idx: number) => (
              <div key={idx} className="timeline-step">
                <div className="step-number">{seccion.orden || idx + 1}</div>
                <div className="step-card">
                  <h4 className="step-title">{seccion.encabezado}</h4>
                  <p className="step-desc">{seccion.descripcion}</p>
                  {seccion.dato_grafico && (
                    <div className="step-visual-hint">
                      <Sparkles size={14} />
                      <span>
                        <strong>Representación sugerida:</strong> {seccion.dato_grafico}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderizarCartilla = () => {
    return (
      <div className="cartilla-container">
        <div className="info-box">
          <BookOpen size={20} />
          <h3>Cartilla Interactiva</h3>
          <p>
            Modo de edición completa para expertos. Utiliza la funcionalidad de "Editar" 
            en las pestañas anteriores para modificar el contenido directamente.
          </p>
        </div>

        <div className="cartilla-content">
          <h4>Información de la Sesión:</h4>
          <ul>
            <li><strong>ID de Sesión:</strong> {sesionId}</li>
            <li><strong>Tipo de Guion:</strong> {guion.tipo === 'diapositiva' ? 'Presentación' : 'Infografía'}</li>
            <li><strong>Estado:</strong> {guion.estado}</li>
            <li><strong>Creado:</strong> {new Date(guion.creado_en).toLocaleString()}</li>
            <li><strong>Expira:</strong> {new Date(expiraEn).toLocaleString()}</li>
          </ul>

          <h4>Opciones de Acción:</h4>
          <div className="cartilla-actions">
            <button className="btn-secondary" onClick={() => setTabActiva('presentacion')}>
              <Edit2 size={16} />
              Editar {guion.tipo === 'diapositiva' ? 'Presentación' : 'Infografía'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="script-panel">
      {/* Header */}
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Panel de Despliegue - {guion.tipo === 'diapositiva' ? '📊 PRESENTACIÓN' : '📈 INFOGRAFÍA'}</h2>
          <p className="panel-subtitle">Sesión: {sesionId.slice(0, 8)}... | Estado: <span className={`status-badge ${guion.estado}`}>{guion.estado}</span></p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button
          className={`tab-button ${tabActiva === 'presentacion' ? 'active' : ''}`}
          onClick={() => setTabActiva('presentacion')}
        >
          <FileText size={18} />
          Presentación
        </button>
        <button
          className={`tab-button ${tabActiva === 'infografia' ? 'active' : ''}`}
          onClick={() => setTabActiva('infografia')}
        >
          <Sparkles size={18} />
          Infografía
        </button>
        <button
          className={`tab-button ${tabActiva === 'cartilla' ? 'active' : ''}`}
          onClick={() => setTabActiva('cartilla')}
        >
          <BookOpen size={18} />
          Cartilla Interactiva
        </button>
      </div>

      {/* Content */}
      <div className="panel-content">
        {tabActiva === 'presentacion' && renderizarDiapositivas(guion.contenido)}
        {tabActiva === 'infografia' && renderizarInfografia(guion.contenido)}
        {tabActiva === 'cartilla' && renderizarCartilla()}
      </div>

      {/* Validador Híbrido - Botones Aprobar/Rechazar */}
      <div className="validation-panel">
        <p className="validation-label">
          <AlertCircle size={16} />
          Control Híbrido: Aprueba o rechaza este recurso pedagógico
        </p>
        <div className="validation-buttons">
          <button
            className="btn-approve"
            onClick={() => onApprove(guion.id_guion)}
            disabled={guion.estado === 'aprobado'}
            title={guion.estado === 'aprobado' ? 'Este guion ya ha sido aprobado' : 'Aprobar este guion'}
          >
            <CheckCircle size={16} />
            Aprobar
          </button>
          <button
            className="btn-reject"
            onClick={() => onReject(guion.id_guion)}
            disabled={guion.estado === 'rechazado'}
            title={guion.estado === 'rechazado' ? 'Este guion ya ha sido rechazado' : 'Rechazar este guion'}
          >
            <AlertCircle size={16} />
            Rechazar
          </button>
          {guion.estado === 'pendiente' && (
            <span className="validation-note">⏳ Pendiente de revisión</span>
          )}
        </div>
      </div>

      {/* Info Footer */}
      <div className="panel-footer">
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          ⏱️ Esta sesión expirará automáticamente el {new Date(expiraEn).toLocaleString()}
        </div>
      </div>
    </div>
  );
};
