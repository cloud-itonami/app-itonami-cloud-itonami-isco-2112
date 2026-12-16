import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objWeatherStation = defineObject({
  apiName: "WeatherStation",
  displayName: "Weather Station",
  pluralDisplayName: "Weather Stations",
  description: "A physical observation station that records meteorological data for analysis and calibration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    elevationMeters: int(),
    lastCalibrationDate: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForecastDraft = defineObject({
  apiName: "ForecastDraft",
  displayName: "Forecast Draft",
  pluralDisplayName: "Forecast Drafts",
  description: "A proposed weather forecast prepared by the autonomous actor for human meteorologist review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastRegion: str(),
    validFrom: ts(),
    validTo: ts(),
    confidenceScore: dbl(),
    reviewStatus: str(),
    draftedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSevereWeatherAlert = defineObject({
  apiName: "SevereWeatherAlert",
  displayName: "Severe Weather Alert",
  pluralDisplayName: "Severe Weather Alerts",
  description: "An escalated alert flagging hazardous meteorological patterns requiring urgent human review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertLevel: str(),
    hazardType: str(),
    affectedRegion: str(),
    issuedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelRunRequest = defineObject({
  apiName: "ModelRunRequest",
  displayName: "Model Run Request",
  pluralDisplayName: "Model Run Requests",
  description: "A proposed computational weather-model execution submitted for Governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    requestedAt: ts(),
    priority: str(),
    estimatedDurationMinutes: int(),
    approvalStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationProcedure = defineObject({
  apiName: "CalibrationProcedure",
  displayName: "Calibration Procedure",
  pluralDisplayName: "Calibration Procedures",
  description: "A proposed sensor or station calibration procedure governed by the autonomous actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetStationCode: str(),
    procedureType: str(),
    proposedAt: ts(),
    requiresFieldVisit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of actor actions and governance decisions for traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    governorDecision: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationObservations = defineLink({
  apiName: "stationObservations",
  one: {
    object: objWeatherStation,
    metadata: {
      apiName: "forecastDrafts",
      displayName: "forecastDrafts",
      pluralDisplayName: "forecastDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDraft,
    metadata: {
      apiName: "sourceStation",
      displayName: "sourceStation",
      pluralDisplayName: "sourceStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAlertOriginatedFrom = defineLink({
  apiName: "alertOriginatedFrom",
  one: {
    object: objSevereWeatherAlert,
    metadata: {
      apiName: "sourceStations",
      displayName: "sourceStations",
      pluralDisplayName: "sourceStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeatherStation,
    metadata: {
      apiName: "originatingAlert",
      displayName: "originatingAlert",
      pluralDisplayName: "originatingAlert",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelRunSupports = defineLink({
  apiName: "modelRunSupports",
  one: {
    object: objModelRunRequest,
    metadata: {
      apiName: "supportedForecastDrafts",
      displayName: "supportedForecastDrafts",
      pluralDisplayName: "supportedForecastDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDraft,
    metadata: {
      apiName: "supportingModelRun",
      displayName: "supportingModelRun",
      pluralDisplayName: "supportingModelRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCalibrationTargets = defineLink({
  apiName: "calibrationTargets",
  one: {
    object: objCalibrationProcedure,
    metadata: {
      apiName: "targetStations",
      displayName: "targetStations",
      pluralDisplayName: "targetStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeatherStation,
    metadata: {
      apiName: "targetingProcedure",
      displayName: "targetingProcedure",
      pluralDisplayName: "targetingProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedForecastDrafts",
      displayName: "recordedForecastDrafts",
      pluralDisplayName: "recordedForecastDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDraft,
    metadata: {
      apiName: "recordingLedgerEntry",
      displayName: "recordingLedgerEntry",
      pluralDisplayName: "recordingLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftForecast = defineCreateObjectAction({
  objectType: objForecastDraft,
  apiName: "draft-forecast",
  displayName: "Draft Forecast",
  description: "Propose a new weather forecast draft based on station observation data for human meteorologist review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastRegion: reqStr(),
    validFrom: reqTs(),
    validTo: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSevereWeather = defineCreateObjectAction({
  objectType: objSevereWeatherAlert,
  apiName: "flag-severe-weather",
  displayName: "Flag Severe Weather Risk",
  description: "Surface hazardous meteorological patterns and escalate for urgent human governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertLevel: reqStr(),
    hazardType: reqStr(),
    affectedRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestModelRun = defineCreateObjectAction({
  objectType: objModelRunRequest,
  apiName: "request-model-run",
  displayName: "Request Model Run",
  description: "Propose a computational weather-model execution for Governor approval before dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    requestedAt: reqTs(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeCalibration = defineCreateObjectAction({
  objectType: objCalibrationProcedure,
  apiName: "propose-calibration",
  displayName: "Propose Instrument Calibration",
  description: "Submit a sensor or station calibration procedure for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetStationCode: reqStr(),
    procedureType: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Record an immutable append-only entry to the governance audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
