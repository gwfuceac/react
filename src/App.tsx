import { useState } from "react";
import { parseISO } from "date-fns";
import { DataTable, type DataTableColumn } from "./components/DataTable";
import {
  generarReporte,
  type EstadoMatricula,
} from "./model/matricula";
import { diferenciaEnDias } from "./utils/fechas";

interface Estudiante {
  id: string;
  estudiante: string;
  programa: string;
  creditos: number;
  matricula: EstadoMatricula;
}

const datosIniciales: Estudiante[] = [
  {
    id: "AL-1042",
    estudiante: "Lucía Martín",
    programa: "Ingeniería Informática",
    creditos: 30,
    matricula: {
      tipo: "ACTIVA",
      asignaturas: [
        { codigo: "PRG-301", nombre: "Programación", creditos: 6 },
        { codigo: "UX-204", nombre: "Diseño de interfaces", creditos: 6 },
      ],
    },
  },
  {
    id: "AL-1088",
    estudiante: "Diego Ramos",
    programa: "Ciencia de Datos",
    creditos: 24,
    matricula: { tipo: "SUSPENDIDA", motivo: "Solicitud del estudiante" },
  },
  {
    id: "AL-1103",
    estudiante: "Nora Vidal",
    programa: "Ingeniería Informática",
    creditos: 36,
    matricula: { tipo: "FINALIZADA", notaMedia: 8.7 },
  },
];

const columnas: DataTableColumn<Estudiante>[] = [
  { key: "id", title: "Expediente" },
  {
    key: "estudiante",
    title: "Estudiante",
    edit: {
      value: (row, draft) => draft.estudiante ?? row.estudiante,
      update: (value, draft) => ({ ...draft, estudiante: value }),
    },
  },
  { key: "programa", title: "Programa" },
  {
    key: "creditos",
    title: "Créditos",
    edit: {
      inputType: "number",
      value: (row, draft) => String(draft.creditos ?? row.creditos),
      update: (value, draft) => ({
        ...draft,
        creditos: value === "" ? 0 : Number(value),
      }),
    },
  },
  {
    key: "matricula",
    title: "Estado de matrícula",
    render: (row) => generarReporte(row.matricula),
  },
];

function App() {
  const [estudiantes, setEstudiantes] = useState(datosIniciales);
  const [fechaInicio, setFechaInicio] = useState("2026-09-01");
  const [fechaFin, setFechaFin] = useState("2026-12-23");

  const diferencia =
    fechaInicio && fechaFin
      ? diferenciaEnDias(parseISO(fechaInicio), parseISO(fechaFin))
      : null;

  function guardarCambios(id: string, cambios: Partial<Estudiante>) {
    setEstudiantes((actuales) =>
      actuales.map((estudiante) =>
        estudiante.id === id ? { ...estudiante, ...cambios } : estudiante,
      ),
    );
  }

  const matriculasActivas = estudiantes.filter(
    ({ matricula }) => matricula.tipo === "ACTIVA",
  ).length;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Campus, inicio">
          <span className="brand-mark">C</span>
          campus<span className="brand-dot">.</span>
        </a>
        <span className="topbar-label">Administración académica</span>
        <div className="avatar" aria-label="Perfil de administración">
          AD
        </div>
      </header>

      <section className="welcome">
        <p className="eyebrow">CURSO 2026 / 2027</p>
        <h1>Gestión de matrículas</h1>
        <p className="welcome-copy">
          Consulta y actualiza el estado académico de tus estudiantes.
        </p>
      </section>

      <section className="summary-grid" aria-label="Resumen académico">
        <article className="summary-card">
          <span className="summary-icon icon-purple" aria-hidden="true">
            ◉
          </span>
          <p className="summary-label">Estudiantes</p>
          <p className="summary-value">{estudiantes.length}</p>
          <p className="summary-note">en el registro</p>
        </article>
        <article className="summary-card">
          <span className="summary-icon icon-green" aria-hidden="true">
            ✓
          </span>
          <p className="summary-label">Matrículas activas</p>
          <p className="summary-value">{matriculasActivas}</p>
          <p className="summary-note">este curso</p>
        </article>
        <article className="summary-card">
          <span className="summary-icon icon-blue" aria-hidden="true">
            ⌂
          </span>
          <p className="summary-label">Programas</p>
          <p className="summary-value">
            {new Set(estudiantes.map(({ programa }) => programa)).size}
          </p>
          <p className="summary-note">con estudiantes inscritos</p>
        </article>
      </section>

      <section className="panel" aria-labelledby="students-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">REGISTRO ACADÉMICO</p>
            <h2 id="students-title">Estudiantes</h2>
          </div>
          <span className="record-count">{estudiantes.length} registros</span>
        </div>
        <DataTable
          rows={estudiantes}
          columns={columnas}
          getRowId={(estudiante) => estudiante.id}
          onSave={guardarCambios}
        />
      </section>

      <section className="date-card" aria-labelledby="date-title">
        <div className="date-copy">
          <span className="date-icon" aria-hidden="true">
            ↗
          </span>
          <div>
            <p className="eyebrow">UTILIDAD DE FECHAS</p>
            <h2 id="date-title">Días entre fechas</h2>
            <p>La diferencia usa días de calendario y conserva el signo.</p>
          </div>
        </div>
        <div className="date-controls">
          <label>
            Inicio
            <input
              type="date"
              value={fechaInicio}
              onChange={(event) => setFechaInicio(event.target.value)}
            />
          </label>
          <span className="date-separator" aria-hidden="true">
            →
          </span>
          <label>
            Fin
            <input
              type="date"
              value={fechaFin}
              onChange={(event) => setFechaFin(event.target.value)}
            />
          </label>
          <output className="date-result" aria-live="polite">
            {diferencia === null ? "—" : `${diferencia} días`}
          </output>
        </div>
      </section>

      <footer>Campus · Datos de demostración para la Práctica 4</footer>
    </main>
  );
}

export default App;
