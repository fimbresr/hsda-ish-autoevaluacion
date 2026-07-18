# Autoevaluación interna ISH - HSDA

Aplicación estática para registrar los 145 reactivos de la Cédula para el diagnóstico de Hospital Seguro de la NOM-016-SSA3-2012.

## Uso

1. Registre los datos generales de la evaluación.
2. Complete los 13 reactivos estructurales, 77 no estructurales y 55 funcionales.
3. Adjunte en cada reactivo la evidencia que sustenta la calificación.
4. Consulte la estimación y los reactivos con nivel Bajo al finalizar.

La herramienta calcula una **estimación interna**: Bajo = 0, Medio = 0.5 y Alto = 1. Aplica `ISH = (0.50 x E) + (0.30 x NE) + (0.20 x CF)`. La clasificación interna resultante es C (0.00-0.35), B (0.36-0.65) o A (0.66-1.00).

No sustituye la calculadora, evaluación ni certificación oficial de la Organización Panamericana de la Salud. La matriz oficial de pesos por reactivo no se incorpora aquí.

Los datos permanecen en el navegador de la persona evaluadora; la aplicación no envía información a servidores externos.

## Verificación local

```sh
npm test
python3 -m http.server 4173
```
