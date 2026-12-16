<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yomi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yomi-v1`
- **Display Name**: Yomi News Intelligence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yomiNewsIntelligenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yomiNewsIntelligenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IntelBufferEntry` (PK: `entityId`) — A raw news item ingested from the kawaraban mirror into Yomi's internal buffer, never exposed in the public Datom log.
- `IntelAssessment` (PK: `entityId`) — An attributed intelligence assessment authored by Yomi in its own voice, gated by credibility and priority thresholds.
- `IntelGovernorPolicy` (PK: `entityId`) — Governance policy governing the IntelGovernor's execution bounds, egress posture, and catastrophe-veto content scan.
- `SynthesisPhase` (PK: `entityId`) — A discrete phase in the synthesis pipeline that transforms buffer entries into candidate assessments.
- `StoreDatomRecord` (PK: `entityId`) — A record in the public Datom log (G4) representing committed state assertions from the Yomi organism.
- `KawarabanMirrorEntry` (PK: `entityId`) — A mirrored news item from the Kawaraban medium that Yomi subscribes to for intelligence ingestion.
