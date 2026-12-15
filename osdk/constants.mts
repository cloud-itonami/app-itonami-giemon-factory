export const REPO_FULL_NAME = "cloud-itonami/app-itonami-giemon-factory" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-giemon-factory-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.giemonfactoryconstructionsafety" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGiemonFactory" as const;
export const ONTOLOGY_DISPLAY_NAME = "Giemon Factory Construction Safety" as const;
export const ONTOLOGY_SUMMARY = "Ontology for construction-order safety decisions, clash geometry, physical robots, and factory floor elements in the Giemon Factory bounded domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/giemon-factory-construction-safety-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionOrder": "entityId",
  "ClashGeometry": "entityId",
  "PhysicalRobot": "entityId",
  "FactoryElement": "entityId",
  "SafetyDecision": "entityId",
  "SceneDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-construction-order": {
    "objectType": "ConstructionOrder",
    "primaryKey": "entityId"
  },
  "resolve-clash-geometry": {
    "objectType": "ClashGeometry",
    "primaryKey": "entityId"
  },
  "calibrate-physical-robot": {
    "objectType": "PhysicalRobot",
    "primaryKey": "entityId"
  },
  "finalize-safety-decision": {
    "objectType": "SafetyDecision",
    "primaryKey": "entityId"
  },
  "install-factory-element": {
    "objectType": "FactoryElement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
