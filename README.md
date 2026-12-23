# Práctica 4 · Módulo 3

Aplicación universitaria construida con React, TypeScript y Vite. Incluye estados de matrícula discriminados, una tabla genérica con edición por fila y un cálculo de días de calendario con `date-fns`.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Vite mostrará la URL local de la aplicación en la terminal.

## Verificación

Comprobar los tipos sin generar archivos:

```bash
npx tsc --noEmit
```

Generar el build de producción:

```bash
npm run build
```

## Estructura

- `src/model/matricula.ts`: tipos e informe exhaustivo del estado de matrícula.
- `src/components/DataTable.tsx`: tabla genérica editable basada en claves `keyof T`.
- `src/utils/fechas.ts`: diferencia con signo entre días de calendario.
- `docs/arquitectura-final.md`: explicación de las decisiones de tipado.
