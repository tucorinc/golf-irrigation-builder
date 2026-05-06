type Props = {
  onImport: (file: File) => void;
  onExport: () => void;
  onReset: () => void;
};

export default function Toolbar({ onImport, onExport, onReset }: Props) {
  return (
    <div className="flex items-center gap-2">
      <label className="cursor-pointer rounded bg-slate-700 px-3 py-2 text-sm">
        Import JSON
        <input
          className="hidden"
          type="file"
          accept="application/json"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImport(file);
            e.currentTarget.value = "";
          }}
        />
      </label>
      <button className="rounded bg-emerald-600 px-3 py-2 text-sm" onClick={onExport}>
        Export JSON
      </button>
      <button className="rounded bg-slate-700 px-3 py-2 text-sm" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
