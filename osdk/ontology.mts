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
  description: "Common governed interface for cloud-itonami/app-itonami-yomi under ADR-2608130100 and ADR-0093.",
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

export const objKawarabanMirror = defineObject({
  apiName: "KawarabanMirror",
  displayName: "Kawaraban Mirror",
  pluralDisplayName: "Kawaraban Mirrors",
  description: "A news mirror feed subscribed to by Yomi, representing the medium through which raw world events are ingested.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mirrorUri: str(),
    ingestionIntervalMs: int(),
    isActive: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelBufferEntry = defineObject({
  apiName: "IntelBufferEntry",
  displayName: "Intel Buffer Entry",
  pluralDisplayName: "Intel Buffer Entrys",
  description: "A single raw news item held exclusively in Yomi's internal buffer, never exposed in the public Datom log.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawText: str(),
    sourceMirrorId: str(),
    ingestedAt: ts(),
    wordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelAssessment = defineObject({
  apiName: "IntelAssessment",
  displayName: "Intel Assessment",
  pluralDisplayName: "Intel Assessments",
  description: "An attributed intelligence assessment authored by Yomi in its own voice, gated by credibility and priority thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentText: str(),
    credibilityScore: dbl(),
    priorityScore: dbl(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelGovernorPolicy = defineObject({
  apiName: "IntelGovernorPolicy",
  displayName: "IntelGovernor Policy",
  pluralDisplayName: "IntelGovernor Policys",
  description: "The governance policy configuration that bounds Yomi's autonomous publication behavior via credibility, priority, and catastrophe-veto gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    minCredibilityThreshold: dbl(),
    minPriorityThreshold: dbl(),
    catastropheVetoEnabled: bool(),
    policyVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisPhase = defineObject({
  apiName: "SynthesisPhase",
  displayName: "Synthesis Phase",
  pluralDisplayName: "Synthesis Phases",
  description: "A discrete phase in the Intel-LLM synthesis pipeline, tracking the progression of assessment generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoreDatomRecord = defineObject({
  apiName: "StoreDatomRecord",
  displayName: "Store Datom Record",
  pluralDisplayName: "Store Datom Records",
  description: "A record in the kotoba Datom log representing persisted state for Yomi's internal store operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomKey: str(),
    datomValue: str(),
    assertedAt: ts(),
    retracted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMirrorIngestsBufferEntry = defineLink({
  apiName: "mirrorIngestsBufferEntry",
  one: {
    object: objKawarabanMirror,
    metadata: {
      apiName: "bufferEntries",
      displayName: "bufferEntries",
      pluralDisplayName: "bufferEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelBufferEntry,
    metadata: {
      apiName: "sourceMirror",
      displayName: "sourceMirror",
      pluralDisplayName: "sourceMirror",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBufferEntryYieldsAssessment = defineLink({
  apiName: "bufferEntryYieldsAssessment",
  one: {
    object: objIntelBufferEntry,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelAssessment,
    metadata: {
      apiName: "sourceBufferEntry",
      displayName: "sourceBufferEntry",
      pluralDisplayName: "sourceBufferEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAssessment = defineLink({
  apiName: "governorPolicyGatesAssessment",
  one: {
    object: objIntelGovernorPolicy,
    metadata: {
      apiName: "gatedAssessments",
      displayName: "gatedAssessments",
      pluralDisplayName: "gatedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelAssessment,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentContainsPhase = defineLink({
  apiName: "assessmentContainsPhase",
  one: {
    object: objIntelAssessment,
    metadata: {
      apiName: "synthesisPhases",
      displayName: "synthesisPhases",
      pluralDisplayName: "synthesisPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPhase,
    metadata: {
      apiName: "parentAssessment",
      displayName: "parentAssessment",
      pluralDisplayName: "parentAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorePersistsDatomRecord = defineLink({
  apiName: "storePersistsDatomRecord",
  one: {
    object: objStoreDatomRecord,
    metadata: {
      apiName: "bufferEntries",
      displayName: "bufferEntries",
      pluralDisplayName: "bufferEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelBufferEntry,
    metadata: {
      apiName: "storeRecord",
      displayName: "storeRecord",
      pluralDisplayName: "storeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestMirrorEntry = defineCreateObjectAction({
  objectType: objIntelBufferEntry,
  apiName: "ingest-mirror-entry",
  displayName: "Ingest Mirror Entry",
  description: "Capture a raw news item from a Kawaraban mirror into the internal Intel buffer, never writing to the public Datom log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawText: reqStr(),
    sourceMirrorId: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSynthesizeAssessment = defineCreateObjectAction({
  objectType: objIntelAssessment,
  apiName: "synthesize-assessment",
  displayName: "Synthesize Assessment",
  description: "Run the Intel-LLM synthesis pipeline over buffered entries to produce an attributed intel assessment in Yomi's voice.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentText: reqStr(),
    credibilityScore: reqDbl(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAssessment = defineCreateObjectAction({
  objectType: objIntelAssessment,
  apiName: "publish-assessment",
  displayName: "Publish Assessment",
  description: "Autonomously publish a synthesized assessment to the feed, gated by credibility, priority, and catastrophe-veto checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentText: reqStr(),
    credibilityScore: reqDbl(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objIntelGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Revise the IntelGovernor policy thresholds for credibility, priority, and catastrophe-veto gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    minCredibilityThreshold: reqDbl(),
    minPriorityThreshold: reqDbl(),
    catastropheVetoEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertStoreDatom = defineCreateObjectAction({
  objectType: objStoreDatomRecord,
  apiName: "assert-store-datom",
  displayName: "Assert Store Datom",
  description: "Assert a new datom fact into the kotoba Datom log for internal state persistence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomKey: reqStr(),
    datomValue: reqStr(),
    assertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
