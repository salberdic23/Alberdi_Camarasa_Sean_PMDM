// Se usa un entero para controlar el estado de la pregunta: 
// 0  -> No contestada
// 1  -> Respuesta correcta
// <0 -> Respuesta incorrecta (número de fallos)
//
// respuestasIncorrectas: Array que contendrá los valores incorrectos introducidos
// intentos: intentos realizados
// acierto: true en caso de haber acertado

export interface IPregunta {
  logotipo: string;
  respuesta: string;

  estado: number;                 // 0 = no contestada, 1 = correcta, <0 = fallos
  respuestasIncorrectas: string[]; 
  intentos: number;               
  acierto: boolean;               

  respuestaUsuario?: string;    // respuesta escrita por el usuario
  fallos: number;              // número de fallos
}
