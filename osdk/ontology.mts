import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-seibutsu under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTaxon = defineObject({
  apiName: "Taxon",
  displayName: "Taxon",
  pluralDisplayName: "Taxons",
  description: "A biological taxonomic rank entry (e.g., phylum, family) registered in the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commonName: str(),
    scientificName: str(),
    rank: str(),
    parentTaxonId: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrait = defineObject({
  apiName: "Trait",
  displayName: "Trait",
  pluralDisplayName: "Traits",
  description: "A morphological or ecological trait record associated with a taxon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taxonId: str(),
    traitName: str(),
    traitValue: str(),
    matureHeightCm: dbl(),
    derivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A field observation record linking a taxon to a specific location and time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taxonId: str(),
    observedAt: ts(),
    locationName: str(),
    latitude: dbl(),
    longitude: dbl(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPresetTaxon = defineObject({
  apiName: "PresetTaxon",
  displayName: "Preset Taxon",
  pluralDisplayName: "Preset Taxons",
  description: "A predefined taxon entry from the kami-vegetation preset, used for bulk seeding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    presetName: str(),
    scientificName: str(),
    rank: str(),
    parentPresetId: str(),
    isSeeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSummary = defineObject({
  apiName: "CoverageSummary",
  displayName: "Coverage Summary",
  pluralDisplayName: "Coverage Summarys",
  description: "An aggregate record summarizing the count and status of catalog entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalTaxa: int(),
    totalTraits: int(),
    totalObservations: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaxonHasTraits = defineLink({
  apiName: "taxonHasTraits",
  one: {
    object: objTaxon,
    metadata: {
      apiName: "traits",
      displayName: "traits",
      pluralDisplayName: "traits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrait,
    metadata: {
      apiName: "parentTaxon",
      displayName: "parentTaxon",
      pluralDisplayName: "parentTaxon",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxonHasObservations = defineLink({
  apiName: "taxonHasObservations",
  one: {
    object: objTaxon,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "parentTaxon",
      displayName: "parentTaxon",
      pluralDisplayName: "parentTaxon",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPresetTaxonMapsToTaxon = defineLink({
  apiName: "presetTaxonMapsToTaxon",
  one: {
    object: objPresetTaxon,
    metadata: {
      apiName: "seededTaxa",
      displayName: "seededTaxa",
      pluralDisplayName: "seededTaxa",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxon,
    metadata: {
      apiName: "sourcePreset",
      displayName: "sourcePreset",
      pluralDisplayName: "sourcePreset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTaxon = defineCreateObjectAction({
  objectType: objTaxon,
  apiName: "register-taxon",
  displayName: "Register Taxon",
  description: "Registers a new taxonomic entry with a valid parent taxon reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commonName: reqStr(),
    scientificName: reqStr(),
    rank: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveTraits = defineCreateObjectAction({
  objectType: objTrait,
  apiName: "derive-traits",
  displayName: "Derive Traits",
  description: "Records morphological or ecological traits for a given taxon.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxonId: reqStr(),
    traitName: reqStr(),
    traitValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "ingest-observation",
  displayName: "Ingest Observation",
  description: "Records a field observation linked to a specific taxon and location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxonId: reqStr(),
    observedAt: reqTs(),
    locationName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeedPresetTaxa = defineCreateObjectAction({
  objectType: objPresetTaxon,
  apiName: "seed-preset-taxa",
  displayName: "Seed Preset Taxa",
  description: "Bulk-loads predefined taxa from the kami-vegetation preset into the catalog, skipping duplicates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    presetName: reqStr(),
    scientificName: reqStr(),
    rank: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCoverageSummary = defineCreateObjectAction({
  objectType: objCoverageSummary,
  apiName: "refresh-coverage-summary",
  displayName: "Refresh Coverage Summary",
  description: "Recalculates aggregate counts of taxa, traits, and observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalTaxa: reqInt(),
    totalTraits: reqInt(),
    totalObservations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
