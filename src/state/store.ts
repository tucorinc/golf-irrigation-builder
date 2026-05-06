import { create } from "zustand";
import { buildStationsAndGroups } from "../lib/builder";
import { getDefaultBackup, mergeForExport, parseBackupText } from "../lib/io";
import type { BackupRoot, BuilderConfig, EditableSectionKey, GroupingMode, SectionData, SectionRecord } from "../types/backup";

type Mode = "new" | "load";

type StoreState = {
  mode: Mode;
  wrapperKey: string;
  fullRoot: BackupRoot;
  editable: Record<EditableSectionKey, SectionData>;
  builder: BuilderConfig;
  activeSection: EditableSectionKey;
  dirty: boolean;
  warning: string | null;
  setMode: (mode: Mode) => void;
  setActiveSection: (section: EditableSectionKey) => void;
  setBuilderField: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
  applyBuilder: () => void;
  setSectionRecords: (key: EditableSectionKey, records: SectionRecord[]) => void;
  importBackupText: (text: string) => void;
  resetToDefault: () => void;
  exportPayload: () => BackupRoot;
};

const DEFAULT_BUILDER: BuilderConfig = {
  holes: 18,
  zonesPerTee: 1,
  zonesPerFairway: 2,
  zonesPerGreen: 1,
  groupingMode: "byHole"
};

const defaultParsed = getDefaultBackup();

export const useBuilderStore = create<StoreState>((set, get) => ({
  mode: "new",
  wrapperKey: defaultParsed.wrapperKey,
  fullRoot: defaultParsed.fullRoot,
  editable: defaultParsed.editable,
  builder: DEFAULT_BUILDER,
  activeSection: "we::station",
  dirty: false,
  warning: null,
  setMode: (mode) => set({ mode }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setBuilderField: (key, value) => {
    set((state) => ({ builder: { ...state.builder, [key]: value } }));
  },
  applyBuilder: () => {
    const state = get();
    const built = buildStationsAndGroups(state.builder, state.editable["we::station"], state.editable["we::stationGroup"]);
    set({
      editable: { ...state.editable, ...built },
      dirty: true
    });
  },
  setSectionRecords: (key, records) => {
    set((state) => ({
      editable: { ...state.editable, [key]: { ...state.editable[key], records } },
      dirty: true
    }));
  },
  importBackupText: (text) => {
    const parsed = parseBackupText(text);
    set({
      mode: "load",
      wrapperKey: parsed.wrapperKey,
      fullRoot: parsed.fullRoot,
      editable: parsed.editable,
      dirty: false,
      warning: text.length > 2_000_000 ? "Large file loaded: editing may feel slower." : null
    });
  },
  resetToDefault: () => {
    const parsed = getDefaultBackup();
    set({
      mode: "new",
      wrapperKey: parsed.wrapperKey,
      fullRoot: parsed.fullRoot,
      editable: parsed.editable,
      builder: DEFAULT_BUILDER,
      dirty: false,
      warning: null
    });
  },
  exportPayload: () => {
    const state = get();
    return mergeForExport(state.fullRoot, state.wrapperKey, state.editable);
  }
}));

export const groupingModeLabels: Record<GroupingMode, string> = {
  byHole: "Group by hole",
  byArea: "Group by area",
  byHoleAndArea: "Group by hole + area"
};
