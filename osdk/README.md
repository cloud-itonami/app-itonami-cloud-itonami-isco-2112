<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-2112 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-211-v1`
- **Display Name**: ISCO-2112 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isco2112ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco2112ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isco2112SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-2112).
- `Isco2112ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.
- `Isco2112CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISCO-2112 concepts to external registries.
- `Isco2112Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISCO-2112.
