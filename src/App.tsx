import { useMemo } from "react";
import BuilderForm from "./components/BuilderForm";
import ModePicker from "./components/ModePicker";
import SectionEditor from "./components/SectionEditor";
import Toolbar from "./components/Toolbar";
import { downloadBackupJson } from "./lib/io";
import { useBuilderStore } from "./state/store";
import type { EditableSectionKey } from "./types/backup";

const SECTION_LABELS: Record<EditableSectionKey, string> = {
  "we::station": "Stations",
  "we::stationGroup": "Station Groups",
  "we::pipe": "Pipes",
  io: "I/O",
  lu: "Lookup"
};

function readText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsText(file);
  });
}

export default function App() {
  const mode = useBuilderStore((s) => s.mode);
  const editable = useBuilderStore((s) => s.editable);
  const warning = useBuilderStore((s) => s.warning);
  const activeSection = useBuilderStore((s) => s.activeSection);
  const dirty = useBuilderStore((s) => s.dirty);
  const setMode = useBuilderStore((s) => s.setMode);
  const setActiveSection = useBuilderStore((s) => s.setActiveSection);
  const setSectionRecords = useBuilderStore((s) => s.setSectionRecords);
  const importBackupText = useBuilderStore((s) => s.importBackupText);
  const resetToDefault = useBuilderStore((s) => s.resetToDefault);
  const exportPayload = useBuilderStore((s) => s.exportPayload);

  const sectionList = useMemo(() => Object.keys(SECTION_LABELS) as EditableSectionKey[], []);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-4 text-slate-100">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900 p-4">
          <div>
            <h1 className="text-xl font-semibold">Golf Irrigation JSON Builder</h1>
            <p className="text-sm text-slate-400">{dirty ? "Unsaved changes" : "Ready"}</p>
          </div>
          <div className="flex items-center gap-3">
            <ModePicker mode={mode} onChange={setMode} />
            <Toolbar
              onImport={async (file) => {
                const text = await readText(file);
                importBackupText(text);
              }}
              onExport={() => downloadBackupJson(exportPayload())}
              onReset={resetToDefault}
            />
          </div>
        </header>

        {warning ? <div className="rounded border border-amber-700 bg-amber-900/30 p-3 text-sm">{warning}</div> : null}

        <div className="grid grid-cols-[220px_1fr] gap-4">
          <aside className="rounded-lg border border-slate-800 bg-slate-900 p-3">
            <nav className="space-y-2">
              {mode === "new" ? <div className="rounded bg-slate-800 px-3 py-2 text-sm">Builder active</div> : null}
              {sectionList.map((key) => (
                <button
                  key={key}
                  className={`w-full rounded px-3 py-2 text-left text-sm ${
                    activeSection === key ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-200"
                  }`}
                  onClick={() => setActiveSection(key)}
                >
                  {SECTION_LABELS[key]}
                </button>
              ))}
            </nav>
          </aside>

          <main className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            {mode === "new" ? <BuilderForm /> : null}
            <div className={mode === "new" ? "mt-6" : ""}>
              <SectionEditor
                title={SECTION_LABELS[activeSection]}
                section={editable[activeSection]}
                onChange={(records) => setSectionRecords(activeSection, records)}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
