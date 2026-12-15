export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yomi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yomi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yominewsintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYomi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yomi News Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Yomi news-intelligence artificial organism that ingests kawaraban news mirrors, runs IntelGovernor-gated LLM synthesis, and autonomously publishes attributed intel assessments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yomi-news-intelligence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KawarabanMirror": "entityId",
  "IntelBufferEntry": "entityId",
  "IntelAssessment": "entityId",
  "IntelGovernorPolicy": "entityId",
  "SynthesisPhase": "entityId",
  "StoreDatomRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-mirror-entry": {
    "objectType": "IntelBufferEntry",
    "primaryKey": "entityId"
  },
  "synthesize-assessment": {
    "objectType": "IntelAssessment",
    "primaryKey": "entityId"
  },
  "publish-assessment": {
    "objectType": "IntelAssessment",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "IntelGovernorPolicy",
    "primaryKey": "entityId"
  },
  "assert-store-datom": {
    "objectType": "StoreDatomRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
