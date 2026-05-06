import { groupingModeLabels, useBuilderStore } from "../state/store";
import type { BuilderConfig } from "../types/backup";

export default function BuilderForm() {
  const builder = useBuilderStore((s) => s.builder);
  const setBuilderField = useBuilderStore((s) => s.setBuilderField);
  const applyBuilder = useBuilderStore((s) => s.applyBuilder);

  const setNumber = (key: keyof BuilderConfig, min = 0) => (value: string) => {
    const parsed = Number(value);
    setBuilderField(key, Number.isFinite(parsed) ? Math.max(min, parsed) : min);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Course Generator</h2>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm text-slate-300">
          Holes
          <input className="mt-1 w-full rounded bg-slate-800 p-2" type="number" value={builder.holes} onChange={(e) => setNumber("holes", 1)(e.target.value)} />
        </label>
        <label className="text-sm text-slate-300">
          Tee zones/hole
          <input className="mt-1 w-full rounded bg-slate-800 p-2" type="number" value={builder.zonesPerTee} onChange={(e) => setNumber("zonesPerTee")(e.target.value)} />
        </label>
        <label className="text-sm text-slate-300">
          Fairway zones/hole
          <input className="mt-1 w-full rounded bg-slate-800 p-2" type="number" value={builder.zonesPerFairway} onChange={(e) => setNumber("zonesPerFairway")(e.target.value)} />
        </label>
        <label className="text-sm text-slate-300">
          Green zones/hole
          <input className="mt-1 w-full rounded bg-slate-800 p-2" type="number" value={builder.zonesPerGreen} onChange={(e) => setNumber("zonesPerGreen")(e.target.value)} />
        </label>
      </div>
      <label className="block text-sm text-slate-300">
        Grouping mode
        <select
          className="mt-1 w-full rounded bg-slate-800 p-2"
          value={builder.groupingMode}
          onChange={(e) => setBuilderField("groupingMode", e.target.value as BuilderConfig["groupingMode"])}
        >
          {Object.entries(groupingModeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button className="rounded bg-emerald-600 px-4 py-2 text-sm font-medium" onClick={applyBuilder}>
        Generate stations and groups
      </button>
    </div>
  );
}
