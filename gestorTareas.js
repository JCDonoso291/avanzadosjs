export function crearGestorTareas() {
  // uso Map para manejar las tareas por id
  const tareas = new Map();

  function agregarTarea({ id, descripcion, etiquetas = [] }) {
    if (tareas.has(id)) return false;

    tareas.set(id, {
      id,
      descripcion,
      completada: false,
      // uso Set para evitar etiquetas repetidas
      etiquetas: new Set(etiquetas)
    });

    return true;
  }

  function marcarCompletada(id) {
    const tarea = tareas.get(id);
    if (tarea) tarea.completada = true;
  }

  function obtenerTareasPorEtiqueta(etiqueta) {
    const resultado = [];

    for (const tarea of tareas.values()) {
      if (tarea.etiquetas.has(etiqueta)) {
        resultado.push(tarea.descripcion);
      }
    }

    return resultado;
  }

  function obtenerResumenTareas() {
    let total = tareas.size;
    let completadas = 0;

    for (const tarea of tareas.values()) {
      if (tarea.completada) completadas++;
    }

    return {
      total,
      completadas,
      pendientes: total - completadas
    };
  }

  // esto funciona como closure porque mantiene las tareas privadas
  return {
    agregarTarea,
    marcarCompletada,
    obtenerTareasPorEtiqueta,
    obtenerResumenTareas
  };
}