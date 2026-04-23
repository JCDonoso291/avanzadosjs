export function procesarListas(...listas) {
  // uso rest para recibir varias listas
  const todos = [...listas.flat()];

  // uso Set para eliminar duplicados
  const invitadosUnicos = new Set(todos);

  return {
    invitadosUnicos,
    conteoTotalInvitados: todos.length,
    conteoInvitadosUnicos: invitadosUnicos.size
  };
}