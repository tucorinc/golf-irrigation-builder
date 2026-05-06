import type { FieldDef, SectionRecord } from "../types/backup";
import { getEditorKind } from "../lib/schema";

type Props = {
  fields: FieldDef[];
  row: SectionRecord;
  onChange: (row: SectionRecord) => void;
  onDelete: () => void;
};

export default function RecordRow({ fields, row, onChange, onDelete }: Props) {
  const setField = (name: string, raw: string | boolean) => {
    const next = { ...row, [name]: raw };
    onChange(next);
  };

  return (
    <tr className="border-t border-slate-800">
      {fields.map((field) => {
        const value = row[field.name];
        const kind = getEditorKind(field);
        return (
          <td key={field.name} className="p-2 align-top">
            {kind === "boolean" ? (
              <input type="checkbox" checked={Boolean(value)} onChange={(e) => setField(field.name, e.target.checked)} />
            ) : (
              <input
                className="w-full rounded bg-slate-800 p-1 text-sm"
                type={kind === "number" ? "number" : "text"}
                value={Array.isArray(value) ? value.join(",") : (value as string | number | undefined) ?? ""}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            )}
          </td>
        );
      })}
      <td className="p-2">
        <button className="rounded bg-rose-700 px-2 py-1 text-xs" onClick={onDelete}>
          Delete
        </button>
      </td>
    </tr>
  );
}
