type Props = {
  mode: "new" | "load";
  onChange: (mode: "new" | "load") => void;
};

export default function ModePicker({ mode, onChange }: Props) {
  return (
    <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-1">
      <button
        className={`rounded-md px-3 py-1 text-sm ${mode === "new" ? "bg-emerald-600 text-white" : "text-slate-300"}`}
        onClick={() => onChange("new")}
      >
        New from scratch
      </button>
      <button
        className={`rounded-md px-3 py-1 text-sm ${mode === "load" ? "bg-emerald-600 text-white" : "text-slate-300"}`}
        onClick={() => onChange("load")}
      >
        Load existing backup
      </button>
    </div>
  );
}
