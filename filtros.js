export function crearFiltroPorPropiedad(propiedad) {
  // closure: recuerda la propiedad a filtrar
  return function(valor, array) {
    return array.filter(obj => {
      if (propiedad === "ciudad") {
        return obj.domicilio.ciudad === valor;
      }
      return obj[propiedad] === valor;
    });
  };
}