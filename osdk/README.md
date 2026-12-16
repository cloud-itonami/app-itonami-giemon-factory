<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-giemon-factory — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-giemon-factory-v1`
- **Display Name**: Giemon Factory Construction Safety
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `giemonFactoryConstructionSafetyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `giemonFactoryConstructionSafetyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConstructionOrder` (PK: `entityId`) — A sequenced construction order defining the build sequence of factory elements, governed by safety-decision admission.
- `FactoryElement` (PK: `entityId`) — A physical or logical element within the Giemon Factory scene, such as a machine, wall, column, or AGV path.
- `ClashGeometry` (PK: `entityId`) — A detected geometric clash between two factory elements, resolved through safety decision workflows.
- `PhysicalRobot` (PK: `entityId`) — A physical robot unit (arm6 work-cell or 4-DOF AGV cart) tracked in the factory digital twin.
- `SafetyDecision` (PK: `entityId`) — A bounded safety decision record governing whether a construction order or clash resolution may proceed.
- `SceneDefinition` (PK: `entityId`) — A top-level scene definition referencing the giemon-factory-r0 scene and its construction-order playback configuration.
