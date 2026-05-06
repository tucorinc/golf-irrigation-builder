import type { FieldDef } from "../types/backup";

export type EditorKind = "number" | "text" | "boolean" | "array";

export function getEditorKind(field: FieldDef): EditorKind {
  if (field.arrayLen > 0) {
    return "array";
  }
  if (field.type === "bool") {
    return "boolean";
  }
  if (["u8", "u16", "u32", "i32"].includes(field.type)) {
    return "number";
  }
  return "text";
}

export function findGroupFieldName(fields: FieldDef[]): string | null {
  const direct = fields.find((field) => /group/i.test(field.name));
  return direct?.name ?? null;
}
