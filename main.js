import usuarios from "./usuarios.js";

import { crearGestorTareas } from "./gestorTareas.js";
import { procesarListas } from "./invitados.js";
import { crearFiltroPorPropiedad } from "./filtros.js";
import { crearRegistroEventos } from "./eventos.js";
import { transformarYAgruparUsuarios } from "./procesadorUsuarios.js";

console.log("--------Ejercicio Nro. 1-------");

const gestor = crearGestorTareas();

gestor.agregarTarea({ id: 1, descripcion: "Estudiar JS", etiquetas: ["estudio"] });
gestor.agregarTarea({ id: 2, descripcion: "Hacer TP", etiquetas: ["escuela"] });

gestor.marcarCompletada(1);

console.log("Tareas con etiqueta estudio:", gestor.obtenerTareasPorEtiqueta("estudio"));
console.log("Resumen:", gestor.obtenerResumenTareas());


console.log("--------Ejercicio Nro. 2-------");

const invitados = procesarListas(
  ["Ana", "Luis"],
  ["Luis", "Carlos"]
);

console.log("Invitados:", invitados);

console.log("--------Ejercicio Nro. 3-------");

const filtrarPorCiudad = crearFiltroPorPropiedad("ciudad");

const usuariosMadrid = filtrarPorCiudad("Madrid", usuarios);

console.log("Usuarios en Madrid:", usuariosMadrid);


console.log("--------Ejercicio Nro. 4-------");

const registro = crearRegistroEventos();

registro.registrarEvento("Inicio sistema");
registro.registrarEvento("Login usuario");

const ahora = Date.now();

console.log("Eventos:", registro.obtenerEventosEntre({
  inicio: ahora - 10000,
  fin: ahora + 10000
}));


console.log("--------Ejercicio Nro. 5-------");

const resultadoUsuarios = transformarYAgruparUsuarios(
  usuarios,
  "edad",
  "pais",
  "ciudad"
);

console.log("Usuarios transformados:", resultadoUsuarios.usuariosTransformados);
console.log("Usuarios por país:", [...resultadoUsuarios.usuariosPorPais]);

