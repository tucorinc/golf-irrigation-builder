import sampleBackup from "../assets/sample-backup.json";
import type { BackupRoot, EditableSectionKey, SectionData } from "../types/backup";

const EDITABLE_KEYS: EditableSectionKey[] = ["we::stationGroup", "we::pipe", "io", "lu", "we::station"];

type ParsedBackup = {
  fullRoot: BackupRoot;
  wrapperKey: string;
  editable: Record<EditableSectionKey, SectionData>;
};

function isSectionLike(value: unknown): value is SectionData {
  return (
    typeof value === "object" &&
    value !== null &&
    "fields" in value &&
    "records" in value &&
    Array.isArray((value as { fields: unknown }).fields)
  );
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getDefaultBackup(): ParsedBackup {
  return parseBackupObject(clone(sampleBackup as BackupRoot));
}

export function parseBackupText(text: string): ParsedBackup {
  return parseBackupObject(JSON.parse(text) as BackupRoot);
}

function parseBackupObject(root: BackupRoot): ParsedBackup {
  const wrapperKey = Object.prototype.hasOwnProperty.call(root, "result")
    ? "result"
    : Object.keys(root)[0];
  const wrapper = (root[wrapperKey] as Record<string, unknown>) ?? {};
  const editable = {} as Record<EditableSectionKey, SectionData>;

  EDITABLE_KEYS.forEach((key) => {
    const value = wrapper[key];
    editable[key] = isSectionLike(value) ? clone(value) : { fields: [], records: [] };
  });

  return { fullRoot: clone(root), wrapperKey, editable };
}

export function mergeForExport(
  fullRoot: BackupRoot,
  wrapperKey: string,
  editable: Record<EditableSectionKey, SectionData>
): BackupRoot {
  const output = clone(fullRoot);
  const wrapper = ((output[wrapperKey] as Record<string, unknown>) ?? {}) as Record<string, unknown>;

  EDITABLE_KEYS.forEach((key) => {
    wrapper[key] = clone(editable[key]);
  });

  output[wrapperKey] = wrapper;
  return output;
}

export function downloadBackupJson(payload: BackupRoot, filename = "backup.json"): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
