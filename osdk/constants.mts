export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seibutsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seibutsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seibutsubiodiversitycatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeibutsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seibutsu Biodiversity Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing biological taxa, traits, and field observations within a local-first biodiversity catalog application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seibutsu-biodiversity-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Taxon": "entityId",
  "Trait": "entityId",
  "Observation": "entityId",
  "PresetTaxon": "entityId",
  "CoverageSummary": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-taxon": {
    "objectType": "Taxon",
    "primaryKey": "entityId"
  },
  "derive-traits": {
    "objectType": "Trait",
    "primaryKey": "entityId"
  },
  "ingest-observation": {
    "objectType": "Observation",
    "primaryKey": "entityId"
  },
  "seed-preset-taxa": {
    "objectType": "PresetTaxon",
    "primaryKey": "entityId"
  },
  "refresh-coverage-summary": {
    "objectType": "CoverageSummary",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
