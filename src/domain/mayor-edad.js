/**
 * Determina si una edad corresponde a una persona mayor de edad.
 * Reglas:
 * - true si edad >= 18
 * - false si 0 <= edad < 18
 * - Entrada inválida (negativos, NaN, null/undefined, no numérico) => lanza error
 * @param {number} edad
 * @returns {boolean}
 */
export function esMayorDeEdad(edad) {
  if (typeof edad !== 'number' || Number.isNaN(edad)) {
    throw new TypeError('Edad inválida: debe ser un número.');
  }
  if (edad < 0) {
    throw new RangeError('Edad inválida: no puede ser negativa.');
  }
  return edad >= 18;
}
