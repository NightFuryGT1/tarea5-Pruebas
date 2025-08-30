# Tabla de decisiones — puedeAprobarPrestamo

**Función:** puedeAprobarPrestamo(persona: { edad: number, ocupacion: 'estudiante'|'empleado'|'retirado', tieneDeudas: boolean }) -> boolean

> La edad se valida (no negativa, numérica), pero **no afecta** el resultado según las reglas del negocio.

## Condiciones
- C1: ocupación = estudiante
- C2: ocupación = empleado
- C3: ocupación = retirado
- C4: tieneDeudas = true/false

## Reglas
| Regla | C1 (estudiante) | C2 (empleado) | C3 (retirado) | C4 (tieneDeudas) | Acción (Aprobar) |
|-------|------------------|---------------|---------------|------------------|------------------|
| R1    | Sí               | –             | –             | –                | **No**           |
| R2    | –                | Sí            | –             | true/false       | **Sí**           |
| R3    | –                | –             | Sí            | false            | **Sí**           |
| R4    | –                | –             | Sí            | true             | **No**           |

## Casos de prueba sugeridos
- Estudiante con/sin deudas → No aprueba
- Empleado con/sin deudas → Sí aprueba
- Retirado sin deudas → Sí aprueba
- Retirado con deudas → No aprueba
- Entradas inválidas (persona/edad/ocupación/tieneDeudas) → Error
