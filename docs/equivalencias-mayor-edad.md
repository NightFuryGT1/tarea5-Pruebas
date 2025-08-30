# Clases de equivalencia — esMayorDeEdad

**Función:** esMayorDeEdad(edad: number) -> boolean

## Clases de entrada
- **E0 (Inválida):** edad no numérica, NaN, null, undefined, negativa.
- **E1 (Válida menor de edad):** 0 <= edad < 18 → **Salida:** false
- **E2 (Válida mayor de edad):** edad >= 18 → **Salida:** true

## Casos representativos
| Caso | Entrada | Clase | Salida esperada | Motivo |
|------|---------|-------|-----------------|--------|
| C1   | -1      | E0    | Error           | Negativa |
| C2   | NaN     | E0    | Error           | No numérico |
| C3   | 0       | E1    | false           | Límite inferior |
| C4   | 17      | E1    | false           | Frontera |
| C5   | 18      | E2    | true            | Frontera |
| C6   | 120     | E2    | true            | Valor alto |
