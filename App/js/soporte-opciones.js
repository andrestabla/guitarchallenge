// Opciones de los casos de soporte. Las usan la página de soporte (js/ui/soporte.js), el panel (js/ui/admin/soporte.js)
// y la API (api/_lib/soporte.js), así que el navegador y el servidor validan contra la misma lista.

// [clave, lo que elige la persona, nombre corto para el panel y los correos]
export const TIPOS = [
  ['problema', 'Algo no funciona', 'Problema técnico'],
  ['contenido', 'Un error en una lección o una canción', 'Error de contenido'],
  ['sugerencia', 'Una sugerencia', 'Sugerencia'],
  ['pregunta', 'Una pregunta', 'Pregunta'],
  ['cuenta', 'Mi cuenta o mis aportes', 'Cuenta y aportes'],
  ['datos', 'Mis datos personales', 'Datos personales'],
];
// abierto: espera al equipo · proceso: el equipo lo está trabajando · respondido: espera a la persona · cerrado
export const ESTADOS = [['abierto', 'Abierto'], ['proceso', 'En proceso'], ['respondido', 'Respondido'], ['cerrado', 'Cerrado']];
export const PRIORIDADES = [['alta', 'Alta'], ['normal', 'Normal'], ['baja', 'Baja']];

// Qué pasa con la corrección, en la propuesta de Claude
export const SITUACIONES = [['hecha', 'Ya está corregido'], ['pendiente', 'Hay que corregirlo'], ['decision', 'Falta una decisión'], ['ninguna', 'No hay nada que corregir']];

export const MAX_ASUNTO = 120, MAX_MENSAJE = 4000;
export const tipoCorto = k => TIPOS.find(t => t[0] === k)?.[2] || k;
export const nombreEstado = k => ESTADOS.find(e => e[0] === k)?.[1] || k;
