import { puedeAprobarPrestamo } from '../domain/prestamo';

describe('puedeAprobarPrestamo', () => {
  test('valida objeto persona', () => {
    expect(() => puedeAprobarPrestamo()).toThrow(TypeError);
    expect(() => puedeAprobarPrestamo(null)).toThrow(TypeError);
    expect(() => puedeAprobarPrestamo('x')).toThrow(TypeError);
  });

  test('valida edad', () => {
    expect(() => puedeAprobarPrestamo({ edad: -1, ocupacion: 'empleado', tieneDeudas: false }))
      .toThrow(TypeError);
    expect(() => puedeAprobarPrestamo({ edad: NaN, ocupacion: 'empleado', tieneDeudas: false }))
      .toThrow(TypeError);
  });

  test('valida ocupacion', () => {
    expect(() => puedeAprobarPrestamo({ edad: 30, ocupacion: 'freelancer', tieneDeudas: false }))
      .toThrow(TypeError);
  });

  test('valida tieneDeudas booleano', () => {
    expect(() => puedeAprobarPrestamo({ edad: 30, ocupacion: 'empleado', tieneDeudas: 'no' }))
      .toThrow(TypeError);
  });

  // Regla 1: estudiante => NO aprueba, aunque no tenga deudas
  test('estudiante sin deudas => false', () => {
    expect(puedeAprobarPrestamo({ edad: 20, ocupacion: 'estudiante', tieneDeudas: false }))
      .toBe(false);
  });
  test('estudiante con deudas => false', () => {
    expect(puedeAprobarPrestamo({ edad: 22, ocupacion: 'estudiante', tieneDeudas: true }))
      .toBe(false);
  });

  // Regla 2: empleado => SÍ aprueba, aunque tenga deudas
  test('empleado sin deudas => true', () => {
    expect(puedeAprobarPrestamo({ edad: 25, ocupacion: 'empleado', tieneDeudas: false }))
      .toBe(true);
  });
  test('empleado con deudas => true', () => {
    expect(puedeAprobarPrestamo({ edad: 25, ocupacion: 'empleado', tieneDeudas: true }))
      .toBe(true);
  });

  // Regla 3 y 4: retirado => depende de deudas
  test('retirado sin deudas => true', () => {
    expect(puedeAprobarPrestamo({ edad: 70, ocupacion: 'retirado', tieneDeudas: false }))
      .toBe(true);
  });
  test('retirado con deudas => false', () => {
    expect(puedeAprobarPrestamo({ edad: 70, ocupacion: 'retirado', tieneDeudas: true }))
      .toBe(false);
  });
});
