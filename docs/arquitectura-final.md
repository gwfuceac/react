# Arquitectura final

La aplicación representa matrículas universitarias, ofrece un listado editable y compara fechas. Las estructuras de dominio se declaran en este repositorio React; no depende ni importa código de otro repositorio.

## Uniones discriminadas y exhaustividad

`EstadoMatricula` reúne `MatriculaActiva`, `MatriculaSuspendida` y `MatriculaFinalizada`. Cada interfaz define `tipo` como un literal distinto (`"ACTIVA"`, `"SUSPENDIDA"` o `"FINALIZADA"`), junto con los datos que corresponden a ese estado.

Al inspeccionar `estado.tipo`, TypeScript estrecha el tipo y solo permite acceder a `asignaturas`, `motivo` o `notaMedia` en su caso válido. `generarReporte` cubre las tres alternativas con un `switch`; asignar el valor del caso `default` a `never` hace que añadir otro estado sin actualizar el reporte sea un error de compilación. En JavaScript, los datos incoherentes o una rama olvidada normalmente solo se descubrirían al ejecutar ese flujo.

## Tabla genérica

`DataTable<T>` usa el mismo componente para cualquier modelo de fila. Las columnas declaran su clave como `keyof T`; un error tipográfico o una columna que no pertenece al modelo falla durante la compilación, en vez de producir celdas vacías o accesos `undefined` en ejecución. Los datos de demostración son estudiantes tipados localmente.

## Edición parcial segura

El borrador de edición se modela como `Partial<T>`, porque durante la edición solo algunos campos tienen valores nuevos. Las funciones de cada columna convierten el valor del control en un `Partial<T>` válido. Guardar combina esos cambios con la fila existente; cancelar descarta el borrador. Así se evita representar una fila parcialmente editada como si todos sus campos ya fueran una instancia completa de `T`.

## Fechas

`diferenciaEnDias` recibe dos instancias `Date` y usa `differenceInCalendarDays` de `date-fns`. Cuenta días de calendario, ignora las horas y conserva la dirección: el resultado es positivo si la fecha final ocurre después de la inicial, negativo si ocurre antes y cero si ambas caen el mismo día. La interfaz interpreta fechas ISO de los controles como fechas locales.

## Tipos de utilidad y evolución

`Partial<T>` expresa que cualquier subconjunto de los campos puede actualizarse. `keyof T` deriva las claves admitidas directamente del modelo; `DataTableColumn<T>` y las funciones de edición conservan esos tipos en toda la interfaz. Estos tipos hacen explícitos los contratos entre componentes y dominio, reducen estados inválidos y permiten detectar incompatibilidades al compilar, antes de que aparezcan como errores runtime.
