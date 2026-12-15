export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-211-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meteorologyisco2112" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meteorological Research Operations" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 unit-group 2112 (Meteorologists) covering weather observation, forecast drafting, severe-weather escalation, model execution, and instrument calibration within an autonom" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meteorology-isco-2112-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WeatherStation": "entityId",
  "ForecastDraft": "entityId",
  "SevereWeatherAlert": "entityId",
  "ModelRunRequest": "entityId",
  "CalibrationProcedure": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-forecast": {
    "objectType": "ForecastDraft",
    "primaryKey": "entityId"
  },
  "flag-severe-weather": {
    "objectType": "SevereWeatherAlert",
    "primaryKey": "entityId"
  },
  "request-model-run": {
    "objectType": "ModelRunRequest",
    "primaryKey": "entityId"
  },
  "propose-calibration": {
    "objectType": "CalibrationProcedure",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
