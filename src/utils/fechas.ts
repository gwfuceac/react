import { differenceInCalendarDays } from "date-fns";

/**
 * Devuelve los días de calendario entre dos fechas: positivo si fechaFinal
 * es posterior, negativo si es anterior y cero si ambas caen el mismo día.
 * Las horas se ignoran; las fechas deben ser instancias Date válidas.
 */
export function diferenciaEnDias(
  fechaInicial: Date,
  fechaFinal: Date,
): number {
  return differenceInCalendarDays(fechaFinal, fechaInicial);
}
