export function crearRegistroEventos() {
  // Map para guardar eventos con timestamp como clave
  const eventos = new Map();

  function registrarEvento(descripcion) {
    let timestamp = Date.now();

    // asegura que no se repita la clave
    while (eventos.has(timestamp)) {
      timestamp++;
    }

    eventos.set(timestamp, descripcion);
  }

  function obtenerEventosEntre({ inicio, fin }) {
    const resultado = [];

    for (const [timestamp, descripcion] of eventos) {
      if (timestamp >= inicio && timestamp <= fin) {
        resultado.push({ timestamp, descripcion });
      }
    }

    return resultado;
  }

  // closure: mantiene los eventos encapsulados
  return {
    registrarEvento,
    obtenerEventosEntre
  };
}