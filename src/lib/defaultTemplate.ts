import sampleBackup from "../assets/sample-backup.json";
import type { BackupRoot } from "../types/backup";

export function getDefaultTemplate(): BackupRoot {
  return JSON.parse(JSON.stringify(sampleBackup)) as BackupRoot;
}
