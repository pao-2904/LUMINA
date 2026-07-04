import { useState } from 'react';
import { Edit2, Save, X, Plus, Trash2 } from 'lucide-react';
import '../styles/EditableContent.css';

interface EditableContentProps {
  contenido: Record<string, any>;
  tipo: 'diapositiva' | 'infografia';
  onSave: (nuevoContenido: Record<string, any>) => void;
  onCancel: () => void;
}

export const EditableContent = ({
  contenido,
  tipo,
  onSave,
  onCancel,
}: EditableContentProps) => {
  const [editando, setEditando] = useState(false);
  const [cambios, setCambios] = useState<Record<string, any>>(JSON.parse(JSON.stringify(contenido)));

  const handleEditarTexto = (ruta: string[], nuevoValor: string) => {
    // Navegar por la ruta del objeto y actualizar el valor
    const actualizar = (obj: any, ruta: string[], valor: string) => {
      if (ruta.length === 1) {
        obj[ruta[0]] = valor;
      } else {
        actualizar(obj[ruta[0]], ruta.slice(1), valor);
      }
    };

    const nuevosCambios = JSON.parse(JSON.stringify(cambios));
    actualizar(nuevosCambios, ruta, nuevoValor);
    setCambios(nuevosCambios);
  };

  const handleGuardar = () => {
    onSave(cambios);
    setEditando(false);
  };

  const handleCancelar = () => {
    setCambios(JSON.parse(JSON.stringify(contenido)));
    setEditando(false);
    onCancel();
  };

  if (tipo === 'diapositiva') {
    return (
      <div className="editable-content">
        <div className="edit-toolbar">
          {!editando ? (
            <button
              className="btn-edit"
              onClick={() => setEditando(true)}
            >
              <Edit2 size={16} />
              Editar Contenido
            </button>
          ) : (
            <>
              <button
                className="btn-save"
                onClick={handleGuardar}
              >
                <Save size={16} />
                Guardar Cambios
              </button>
              <button
                className="btn-cancel"
                onClick={handleCancelar}
              >
                <X size={16} />
                Cancelar
              </button>
            </>
          )}
        </div>

        {editando ? (
          <div className="edit-form">
            {/* Introducción */}
            {cambios.introduccion && (
              <div className="edit-field">
                <label>Introducción / Resumen Pedagógico</label>
                <textarea
                  value={cambios.introduccion}
                  onChange={(e) => handleEditarTexto(['introduccion'], e.target.value)}
                  rows={3}
                />
              </div>
            )}

            {/* Diapositivas */}
            {cambios.diapositivas && (
              <div className="edit-section">
                <h4>Editar Diapositivas</h4>
                {cambios.diapositivas.map((slide: any, idx: number) => (
                  <div key={idx} className="edit-slide">
                    <div className="edit-field">
                      <label>Lámina {idx + 1} - Título</label>
                      <input
                        type="text"
                        value={slide.titulo}
                        onChange={(e) => handleEditarTexto(['diapositivas', idx, 'titulo'], e.target.value)}
                      />
                    </div>

                    <div className="edit-field">
                      <label>Contenido Principal</label>
                      <textarea
                        value={slide.contenido_principal}
                        onChange={(e) => handleEditarTexto(['diapositivas', idx, 'contenido_principal'], e.target.value)}
                        rows={4}
                      />
                    </div>

                    <div className="edit-field">
                      <label>Puntos Clave (uno por línea)</label>
                      <textarea
                        value={slide.puntos_clave?.join('\n') || ''}
                        onChange={(e) => {
                          const bullets = e.target.value.split('\n').filter(b => b.trim());
                          handleEditarTexto(['diapositivas', idx, 'puntos_clave'], bullets);
                        }}
                        rows={4}
                        placeholder="• Punto 1&#10;• Punto 2&#10;• Punto 3"
                      />
                    </div>

                    <div className="edit-field">
                      <label>Nota Pedagógica</label>
                      <textarea
                        value={slide.nota_pedagogica}
                        onChange={(e) => handleEditarTexto(['diapositivas', idx, 'nota_pedagogica'], e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="view-mode">
            {cambios.introduccion && (
              <div className="view-intro">
                <strong>📌 Resumen:</strong> {cambios.introduccion}
              </div>
            )}
            {cambios.diapositivas && cambios.diapositivas.map((slide: any, idx: number) => (
              <div key={idx} className="view-slide">
                <h4>Lámina {idx + 1}: {slide.titulo}</h4>
                <p>{slide.contenido_principal}</p>
                {slide.puntos_clave && (
                  <ul>
                    {slide.puntos_clave.map((p: string, i: number) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                )}
                <p className="pedagogy"><strong>💡</strong> {slide.nota_pedagogica}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (tipo === 'infografia') {
    return (
      <div className="editable-content">
        <div className="edit-toolbar">
          {!editando ? (
            <button
              className="btn-edit"
              onClick={() => setEditando(true)}
            >
              <Edit2 size={16} />
              Editar Contenido
            </button>
          ) : (
            <>
              <button
                className="btn-save"
                onClick={handleGuardar}
              >
                <Save size={16} />
                Guardar Cambios
              </button>
              <button
                className="btn-cancel"
                onClick={handleCancelar}
              >
                <X size={16} />
                Cancelar
              </button>
            </>
          )}
        </div>

        {editando ? (
          <div className="edit-form">
            {/* Resumen */}
            {cambios.resumen && (
              <div className="edit-field">
                <label>Resumen / Llamado a la Acción</label>
                <textarea
                  value={cambios.resumen}
                  onChange={(e) => handleEditarTexto(['resumen'], e.target.value)}
                  rows={3}
                />
              </div>
            )}

            {/* Secciones */}
            {cambios.secciones && (
              <div className="edit-section">
                <h4>Editar Secciones</h4>
                {cambios.secciones.map((seccion: any, idx: number) => (
                  <div key={idx} className="edit-seccion">
                    <div className="edit-field">
                      <label>Orden</label>
                      <input
                        type="number"
                        value={seccion.orden}
                        onChange={(e) => handleEditarTexto(['secciones', idx, 'orden'], e.target.value)}
                      />
                    </div>

                    <div className="edit-field">
                      <label>Encabezado / Título</label>
                      <input
                        type="text"
                        value={seccion.encabezado}
                        onChange={(e) => handleEditarTexto(['secciones', idx, 'encabezado'], e.target.value)}
                      />
                    </div>

                    <div className="edit-field">
                      <label>Descripción</label>
                      <textarea
                        value={seccion.descripcion}
                        onChange={(e) => handleEditarTexto(['secciones', idx, 'descripcion'], e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="edit-field">
                      <label>Dato Gráfico / Representación Sugerida</label>
                      <input
                        type="text"
                        value={seccion.dato_grafico}
                        onChange={(e) => handleEditarTexto(['secciones', idx, 'dato_grafico'], e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="view-mode">
            {cambios.resumen && (
              <div className="view-intro">
                <strong>📢 Introducción:</strong> {cambios.resumen}
              </div>
            )}
            {cambios.secciones && cambios.secciones.map((seccion: any, idx: number) => (
              <div key={idx} className="view-seccion">
                <h4>{seccion.orden}. {seccion.encabezado}</h4>
                <p>{seccion.descripcion}</p>
                <p className="visual-hint">📊 Representación: {seccion.dato_grafico}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
};
