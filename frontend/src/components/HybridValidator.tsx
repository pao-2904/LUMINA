import { AlertCircle, CheckCircle, Clock, Lock, Unlock } from 'lucide-react';
import '../styles/HybridValidator.css';

interface GuionValidation {
  id_guion: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  tipo: 'diapositiva' | 'infografia';
  cambios_pendientes?: boolean;
}

interface HybridValidatorProps {
  guiones: GuionValidation[];
  onApprove: (id_guion: string) => void;
  onReject: (id_guion: string) => void;
  bloqueado: boolean;
  razonBloqueo?: string;
}

export const HybridValidator = ({
  guiones,
  onApprove,
  onReject,
  bloqueado,
  razonBloqueo,
}: HybridValidatorProps) => {
  // Calcular el estado general de validación
  const todosAprobados = guiones.every((g) => g.estado === 'aprobado');
  const algunoPendiente = guiones.some((g) => g.estado === 'pendiente');
  const algunoRechazado = guiones.some((g) => g.estado === 'rechazado');

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'aprobado':
        return 'success';
      case 'rechazado':
        return 'error';
      case 'pendiente':
        return 'warning';
      default:
        return 'neutral';
    }
  };

  const getEstadoIcono = (estado: string) => {
    switch (estado) {
      case 'aprobado':
        return <CheckCircle size={16} />;
      case 'rechazado':
        return <AlertCircle size={16} />;
      case 'pendiente':
        return <Clock size={16} />;
      default:
        return null;
    }
  };

  const getEstadoTexto = (estado: string) => {
    switch (estado) {
      case 'aprobado':
        return 'APROBADO';
      case 'rechazado':
        return 'RECHAZADO';
      case 'pendiente':
        return 'PENDIENTE';
      default:
        return 'DESCONOCIDO';
    }
  };

  return (
    <div className={`hybrid-validator ${bloqueado ? 'locked' : 'unlocked'}`}>
      {/* Encabezado */}
      <div className="validator-header">
        <div className="header-info">
          <h3 className="validator-title">
            {bloqueado ? <Lock size={20} /> : <Unlock size={20} />}
            Control Híbrido de Calidad Pedagógica
          </h3>
          <p className="validator-subtitle">
            Validación obligatoria de recursos: {guiones.length} elemento(s) detectado(s)
          </p>
        </div>

        {/* Estado General */}
        <div className="validator-status">
          {bloqueado ? (
            <div className="status-blocked">
              <Lock size={24} />
              <div>
                <p className="status-label">BLOQUEADO</p>
                <p className="status-message">{razonBloqueo || 'Hay guiones pendientes'}</p>
              </div>
            </div>
          ) : todosAprobados ? (
            <div className="status-unlocked">
              <CheckCircle size={24} />
              <div>
                <p className="status-label">DESBLOQUEADO</p>
                <p className="status-message">Listo para generar o simular</p>
              </div>
            </div>
          ) : (
            <div className="status-pending">
              <Clock size={24} />
              <div>
                <p className="status-label">EN REVISIÓN</p>
                <p className="status-message">Completa la validación</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lista de Guiones y sus Estados */}
      <div className="guiones-list">
        {guiones.map((guion, idx) => (
          <div
            key={guion.id_guion}
            className={`guion-item estado-${getEstadoColor(guion.estado)}`}
          >
            {/* Información del Guion */}
            <div className="guion-info">
              <div className="guion-numero">{idx + 1}</div>
              <div className="guion-details">
                <h4 className="guion-titulo">
                  Guion #{idx + 1} - {guion.tipo === 'diapositiva' ? '📊 Presentación' : '📈 Infografía'}
                </h4>
                <div className="guion-meta">
                  <span className={`estado-badge ${getEstadoColor(guion.estado)}`}>
                    {getEstadoIcono(guion.estado)}
                    {getEstadoTexto(guion.estado)}
                  </span>
                  {guion.cambios_pendientes && (
                    <span className="badge-cambios">
                      ✏️ Cambios sin guardar
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Controles de Aprobación */}
            <div className="guion-controls">
              <button
                className="btn-validator-approve"
                onClick={() => onApprove(guion.id_guion)}
                disabled={guion.estado === 'aprobado' || guion.cambios_pendientes}
                title={
                  guion.estado === 'aprobado'
                    ? 'Este guion ya fue aprobado'
                    : guion.cambios_pendientes
                    ? 'Guarda los cambios antes de aprobar'
                    : 'Aprobar este guion'
                }
              >
                <CheckCircle size={16} />
                Aprobar
              </button>
              <button
                className="btn-validator-reject"
                onClick={() => onReject(guion.id_guion)}
                disabled={guion.estado === 'rechazado' || guion.cambios_pendientes}
                title={
                  guion.estado === 'rechazado'
                    ? 'Este guion ya fue rechazado'
                    : guion.cambios_pendientes
                    ? 'Guarda los cambios antes de rechazar'
                    : 'Rechazar este guion'
                }
              >
                <AlertCircle size={16} />
                Rechazar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen y Próximos Pasos */}
      <div className="validator-summary">
        <div className="summary-stat">
          <span className="stat-label">Aprobados:</span>
          <span className="stat-value success">
            {guiones.filter((g) => g.estado === 'aprobado').length}/{guiones.length}
          </span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Pendientes:</span>
          <span className="stat-value warning">
            {guiones.filter((g) => g.estado === 'pendiente').length}/{guiones.length}
          </span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Rechazados:</span>
          <span className="stat-value error">
            {guiones.filter((g) => g.estado === 'rechazado').length}/{guiones.length}
          </span>
        </div>
      </div>

      {/* Advertencia si está bloqueado */}
      {bloqueado && (
        <div className="validator-warning">
          <AlertCircle size={18} />
          <p>
            <strong>⚠️ Sistema Bloqueado:</strong> No puedes avanzar hasta que <strong>todos</strong> los
            recursos pedagógicos estén en estado "APROBADO". Completa la revisión y aprobación.
          </p>
        </div>
      )}

      {/* Botón de Acción Siguiente (solo si desbloqueado) */}
      {!bloqueado && todosAprobados && (
        <div className="validator-next-action">
          <button className="btn-next-step">
            ✨ Proceder a Generación Final / Simulación
          </button>
        </div>
      )}
    </div>
  );
};
