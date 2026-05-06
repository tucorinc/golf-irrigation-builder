import type { BuilderConfig, EditableSectionKey, FieldDef, SectionData, SectionRecord } from "../types/backup";
import { findGroupFieldName } from "./schema";

function toArrayRecords(records: SectionData["records"]): SectionRecord[] {
  if (Array.isArray(records)) {
    return records;
  }
  return Object.values(records);
}

function fieldName(fields: FieldDef[], regex: RegExp, fallback: string): string {
  return fields.find((field) => regex.test(field.name))?.name ?? fallback;
}

function stationTypePrefix(area: "tee" | "fairway" | "green"): string {
  if (area === "tee") return "T";
  if (area === "fairway") return "F";
  return "G";
}

type BuildResult = Pick<Record<EditableSectionKey, SectionData>, "we::station" | "we::stationGroup">;

export function buildStationsAndGroups(
  config: BuilderConfig,
  stationTemplate: SectionData,
  groupTemplate: SectionData
): BuildResult {
  const stationFields = stationTemplate.fields;
  const groupFields = groupTemplate.fields;
  const stationIdField = fieldName(stationFields, /^(id|stationId)$/i, "id");
  const stationNameField = fieldName(stationFields, /name/i, "name");
  const stationGroupField = findGroupFieldName(stationFields) ?? "groupId";

  const groupIdField = fieldName(groupFields, /^id$/i, "id");
  const groupNameField = fieldName(groupFields, /name/i, "name");

  const stations: SectionRecord[] = [];
  let stationId = 1;

  const counts = [
    { area: "tee" as const, count: config.zonesPerTee },
    { area: "fairway" as const, count: config.zonesPerFairway },
    { area: "green" as const, count: config.zonesPerGreen }
  ];

  for (let hole = 1; hole <= config.holes; hole += 1) {
    for (const { area, count } of counts) {
      for (let index = 1; index <= count; index += 1) {
        stations.push({
          [stationIdField]: stationId,
          [stationNameField]: `H${String(hole).padStart(2, "0")}-${stationTypePrefix(area)}${index}`,
          hole,
          area,
          zone: index,
          [stationGroupField]: []
        });
        stationId += 1;
      }
    }
  }

  const groups: SectionRecord[] = [];
  let groupId = 1;
  const pushGroup = (name: string) => {
    groups.push({
      [groupIdField]: groupId,
      [groupNameField]: name
    });
    groupId += 1;
  };

  if (config.groupingMode === "byHole" || config.groupingMode === "byHoleAndArea") {
    for (let hole = 1; hole <= config.holes; hole += 1) {
      pushGroup(`H${String(hole).padStart(2, "0")}`);
    }
  }

  if (config.groupingMode === "byArea" || config.groupingMode === "byHoleAndArea") {
    ["Tees", "Fairways", "Greens"].forEach(pushGroup);
  }

  const groupRecords = toArrayRecords(groupTemplate.records);
  const mergedGroupFields = groupFields.length > 0 ? groupFields : [{ id: 1, name: groupIdField, type: "u16", arrayLen: 0 }];
  const mergedStationFields = stationFields.length > 0 ? stationFields : [{ id: 1, name: stationIdField, type: "u16", arrayLen: 0 }];

  return {
    "we::station": {
      fields: mergedStationFields,
      records: stations
    },
    "we::stationGroup": {
      fields: mergedGroupFields,
      records: groups.length > 0 ? groups : groupRecords
    }
  };
}
