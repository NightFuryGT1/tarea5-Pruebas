import { esMayorDeEdad } from '../domain/mayor-edad';

describe('esMayorDeEdad', () => {
  test('lanza error si edad es NaN', () => {
    expect(() => esMayorDeEdad(NaN)).toThrow(TypeError);
  });

  test('lanza error si edad es null/undefined/no numérico', () => {
    expect(() => esMayorDeEdad()).toThrow(TypeError);
    expect(() => esMayorDeEdad(null)).toThrow(TypeError);
    expect(() => esMayorDeEdad('18')).toThrow(TypeError);
  });

  test('lanza error si edad es negativa', () => {
    expect(() => esMayorDeEdad(-1)).toThrow(RangeError);
  });

  // 0 <= edad < 18 => false (clase de equivalencia menor de edad)
  test('retorna false si edad es 0', () => {
    expect(esMayorDeEdad(0)).toBe(false);
  });
  test('frontera 17 => false', () => {
    expect(esMayorDeEdad(17)).toBe(false);
  });
  test('edad intermedia menor a 18 => false', () => {
    expect(esMayorDeEdad(10)).toBe(false);
  });

  // edad >= 18 => true (clase de equivalencia mayor de edad)
  test('frontera 18 => true', () => {
    expect(esMayorDeEdad(18)).toBe(true);
  });
  test('edad grande => true', () => {
    expect(esMayorDeEdad(120)).toBe(true);
  });
});
