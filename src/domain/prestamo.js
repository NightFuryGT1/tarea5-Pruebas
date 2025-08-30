/**
 * Reglas:
 * 1. estudiante  => NO se aprueba (false), aunque no tenga deudas
 * 2. empleado    => SÍ se aprueba (true), aunque tenga deudas
 * 3. retirado    => SÍ se aprueba si NO tiene deudas
 * 4. retirado    => NO se aprueba si tiene deudas
 *
 * Validaciones explícitas: persona/edad/ocupacion/tieneDeudas válidos.
 * La edad no interviene en la aprobación según las reglas, pero se valida.
 *
 * @typedef {'estudiante'|'empleado'|'retirado'} Ocupacion
 * @typedef {Object} Persona
 * @property {number} edad
 * @property {Ocupacion} ocupacion
 * @property {boolean} tieneDeudas
 *
 * @param {Persona} persona
 * @returns {boolean}
 */
export function puedeAprobarPrestamo(persona) {
  if (!persona || typeof persona !== 'object') {
    throw new TypeError('Persona inválida: se requiere un objeto.');
  }
  const { edad, ocupacion, tieneDeudas } = persona;

  if (typeof edad !== 'number' || Number.isNaN(edad) || edad < 0) {
    throw new TypeError('Edad inválida en persona.');
  }
  const ocupacionesValidas = ['estudiante', 'empleado', 'retirado'];
  if (!ocupacionesValidas.includes(ocupacion)) {
    throw new TypeError('Ocupación inválida.');
  }
  if (typeof tieneDeudas !== 'boolean') {
    throw new TypeError('tieneDeudas debe ser booleano.');
  }

  if (ocupacion === 'estudiante') return false;
  if (ocupacion === 'empleado') return true;
  // ocupacion === 'retirado'
  return !tieneDeudas;
}
