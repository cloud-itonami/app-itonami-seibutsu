import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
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
    scientificName: str(),
    commonName: str(),
    rank: str(),
    parentTaxonId: str(),
    registeredAt: ts(),
    isPreset: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    heightRangeMinCm: dbl(),
    heightRangeMaxCm: dbl(),
    derivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    latitude: dbl(),
    longitude: dbl(),
    notes: str(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPresetTaxon = defineObject({
  apiName: "PresetTaxon",
  displayName: "Preset Taxon",
  pluralDisplayName: "Preset Taxons",
  description: "A seed taxon definition from the kami-vegetation preset used for initial catalog population.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scientificName: str(),
    commonName: str(),
    rank: str(),
    parentScientificName: str(),
    traitsJson: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSummary = defineObject({
  apiName: "CoverageSummary",
  displayName: "Coverage Summary",
  pluralDisplayName: "Coverage Summarys",
  description: "An aggregated summary of catalog coverage including counts of taxa, traits, and observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalTaxa: int(),
    totalTraits: int(),
    totalObservations: int(),
    lastRefreshedAt: ts(),
    isStale: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaxonHasTrait = defineLink({
  apiName: "taxonHasTrait",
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

export const linkTaxonHasObservation = defineLink({
  apiName: "taxonHasObservation",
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

export const linkPresetTaxonResolvesToTaxon = defineLink({
  apiName: "presetTaxonResolvesToTaxon",
  one: {
    object: objPresetTaxon,
    metadata: {
      apiName: "resolvedTaxa",
      displayName: "resolvedTaxa",
      pluralDisplayName: "resolvedTaxa",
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

export const linkCoverageSummarizesTaxa = defineLink({
  apiName: "coverageSummarizesTaxa",
  one: {
    object: objCoverageSummary,
    metadata: {
      apiName: "summarizedTaxa",
      displayName: "summarizedTaxa",
      pluralDisplayName: "summarizedTaxa",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxon,
    metadata: {
      apiName: "sourceSummary",
      displayName: "sourceSummary",
      pluralDisplayName: "sourceSummary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "seibutsuBiodiversityCatalogToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "seibutsuBiodiversityCatalogGovernedRecords",
      displayName: "seibutsuBiodiversityCatalogGovernedRecords",
      pluralDisplayName: "seibutsuBiodiversityCatalogGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxon,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "seibutsuBiodiversityCatalogToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "seibutsuBiodiversityCatalogDomainItems",
      displayName: "seibutsuBiodiversityCatalogDomainItems",
      pluralDisplayName: "seibutsuBiodiversityCatalogDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxon,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterTaxon = defineCreateObjectAction({
  objectType: objTaxon,
  apiName: "register-taxon",
  displayName: "Register Taxon",
  description: "Registers a new taxonomic entry with a parent taxon reference, enforcing hierarchy integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scientificName: reqStr(),
    commonName: reqStr(),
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
  description: "Derives and records morphological or ecological traits for a given taxon.",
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
  description: "Records a field observation linking a taxon to a geographic location and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxonId: reqStr(),
    observedAt: reqTs(),
    latitude: reqDbl(),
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
  description: "Loads the kami-vegetation preset taxa (7 families and 4 phyla) into the catalog, skipping duplicates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scientificName: reqStr(),
    commonName: reqStr(),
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
  description: "Recomputes aggregate counts of taxa, traits, and observations across the catalog.",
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
