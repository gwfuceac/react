import { useState, type ReactNode } from "react";

export interface DataTableColumn<T> {
  key: keyof T;
  title: string;
  render?: (row: T) => ReactNode;
  edit?: {
    value: (row: T, draft: Partial<T>) => string;
    update: (value: string, draft: Partial<T>) => Partial<T>;
    inputType?: "text" | "number";
  };
}

interface DataTableProps<T> {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string;
  onSave: (rowId: string, changes: Partial<T>) => void;
}

export function DataTable<T>({
  rows,
  columns,
  getRowId,
  onSave,
}: DataTableProps<T>) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<T>>({});

  function startEditing(rowId: string) {
    setEditingId(rowId);
    setDraft({});
  }

  function cancelEditing() {
    setEditingId(null);
    setDraft({});
  }

  function saveEditing(rowId: string) {
    onSave(rowId, draft);
    cancelEditing();
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} scope="col">
                {column.title}
              </th>
            ))}
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const rowId = getRowId(row);
            const isEditing = editingId === rowId;

            return (
              <tr key={rowId}>
                {columns.map((column) => {
                  const cell = row[column.key];
                  const editor = column.edit;

                  return (
                    <td key={String(column.key)}>
                      {isEditing && editor ? (
                        <input
                          aria-label={`${column.title} de ${rowId}`}
                          type={editor.inputType ?? "text"}
                          min={editor.inputType === "number" ? 0 : undefined}
                          value={editor.value(row, draft)}
                          onChange={(event) =>
                            setDraft((current) =>
                              editor.update(event.target.value, current),
                            )
                          }
                        />
                      ) : column.render ? (
                        column.render(row)
                      ) : (
                        String(cell)
                      )}
                    </td>
                  );
                })}
                <td className="row-actions">
                  {isEditing ? (
                    <>
                      <button
                        className="button button-small"
                        onClick={() => saveEditing(rowId)}
                        type="button"
                      >
                        Guardar
                      </button>
                      <button
                        className="button button-small button-quiet"
                        onClick={cancelEditing}
                        type="button"
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      className="button button-small button-quiet"
                      onClick={() => startEditing(rowId)}
                      type="button"
                    >
                      Editar
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {rows.length === 0 && (
        <p className="empty-state">No hay matrículas para mostrar.</p>
      )}
    </div>
  );
}
