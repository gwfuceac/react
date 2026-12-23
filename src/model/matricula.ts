export interface Asignatura {
  codigo: string;
  nombre: string;
  creditos: number;
}

export interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivo: string;
}

export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Activa · ${estado.asignaturas.length} asignaturas`;
    case "SUSPENDIDA":
      return `Suspendida · ${estado.motivo}`;
    case "FINALIZADA":
      return `Finalizada · media ${estado.notaMedia.toFixed(1)}`;
    default: {
      const estadoNoContemplado: never = estado;
      return estadoNoContemplado;
    }
  }
}
