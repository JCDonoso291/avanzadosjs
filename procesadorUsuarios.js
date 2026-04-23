export function transformarYAgruparUsuarios(usuariosApi, ...propiedadesAdicionales) {
  const usuariosTransformados = [];
  const usuariosPorPais = new Map(); // uso Map para agrupar por pais

  for (const usuario of usuariosApi) {

    // desestructuracion del objeto usuario
    const { id, nombre, email, domicilio, edad } = usuario;

    let nuevoUsuario = {
      userId: id,
      nombre,
      email
    };

    // agrego propiedades segun lo que pida la funcion
    for (const prop of propiedadesAdicionales) {
      if (prop === "edad") {
        nuevoUsuario.edad = edad;
      }

      if (prop === "pais") {
        nuevoUsuario.pais = domicilio.pais;
      }

      if (prop === "ciudad") {
        nuevoUsuario.ciudad = domicilio.ciudad;
      }
    }

    usuariosTransformados.push(nuevoUsuario);

    // agrupacion por pais usando Set para ids unicos
    if (propiedadesAdicionales.includes("pais")) {
      const pais = domicilio.pais;

      if (!usuariosPorPais.has(pais)) {
        usuariosPorPais.set(pais, new Set());
      }

      usuariosPorPais.get(pais).add(id);
    }
  }

  return {
    usuariosTransformados,
    usuariosPorPais
  };
}