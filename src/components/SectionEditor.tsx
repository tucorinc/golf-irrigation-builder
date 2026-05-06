import RecordRow from "./RecordRow";
import { findGroupFieldName } from "../lib/schema";
import type { FieldDef, SectionData, SectionRecord } from "../types/backup";

type Props = {
  title: string;
  section: SectionData;
  onChange: (records: SectionRecord[]) => void;
};

function recordsToArray(section: SectionData): SectionRecord[] {
  return Array.isArray(section.records) ? section.records : Object.values(section.records);
}

function emptyRecord(fields: FieldDef[]): SectionRecord {
  return fields.reduce<SectionRecord>((acc, field) => {
    acc[field.name] = field.type === "bool" ? false : "";
    return acc;
  }, {});
}

export default function SectionEditor({ title, section, onChange }: Props) {
  const rows = recordsToArray(section);
  const groupField = findGroupFieldName(section.fields);
  const fieldNames = section.fields.map((field) => field.name);
  if (section.fields.length === 0) {
    return (
      <div className="rounded border border-slate-800 bg-slate-900/40 p-4 text-sm text-slate-300">
        <h2 className="mb-2 text-lg font-semibold">{title}</h2>
        No schema fields found for this section in the loaded file.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          className="rounded bg-sky-700 px-3 py-1 text-sm"
          onClick={() => onChange([...rows, emptyRecord(section.fields)])}
        >
          Add row
        </button>
      </div>
      {groupField ? (
        <p className="text-xs text-slate-400">
          Detected group field: <span className="font-mono">{groupField}</span> (manual override available by editing this column).
        </p>
      ) : (
        <p className="text-xs text-amber-400">No group field auto-detected. You can still use any column manually.</p>
      )}
      <div className="max-h-[58vh] overflow-auto rounded border border-slate-800">
        <table className="min-w-full border-collapse">
          <thead className="sticky top-0 bg-slate-900">
            <tr>
              {fieldNames.map((name) => (
                <th key={name} className="border-b border-slate-700 px-2 py-2 text-left text-xs uppercase text-slate-400">
                  {name}
                </th>
              ))}
              <th className="border-b border-slate-700 px-2 py-2 text-left text-xs uppercase text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <RecordRow
                key={index}
                fields={section.fields}
                row={row}
                onChange={(next) => {
                  const updated = [...rows];
                  updated[index] = next;
                  onChange(updated);
                }}
                onDelete={() => onChange(rows.filter((_, rowIndex) => rowIndex !== index))}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
