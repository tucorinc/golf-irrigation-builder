export type PrimitiveFieldType = "u8" | "u16" | "u32" | "i32" | "byteStr" | "bool";

export type FieldDef = {
  id: number;
  name: string;
  type: PrimitiveFieldType | string;
  arrayLen: number;
};

export type RecordValue = string | number | boolean | null | undefined | Array<string | number | boolean>;
export type SectionRecord = Record<string, RecordValue>;

export type SectionData = {
  fields: FieldDef[];
  records: SectionRecord[] | Record<string, SectionRecord>;
};

export type EditableSectionKey = "we::stationGroup" | "we::pipe" | "io" | "lu" | "we::station";

export type GroupingMode = "byHole" | "byArea" | "byHoleAndArea";

export type BuilderConfig = {
  holes: number;
  zonesPerTee: number;
  zonesPerFairway: number;
  zonesPerGreen: number;
  groupingMode: GroupingMode;
};

export type BackupRoot = Record<string, unknown>;
