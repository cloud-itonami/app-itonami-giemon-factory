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

## Domain-direct runtime (AWAI-4489)

`runtime.mts` no longer admits governed actions on its own. Every action listed in
`domain-bridge.mts` (`DOMAIN_ACTION_ROUTES`) carries a `domainRequest` and is decided, in both
`VALIDATE_ONLY` and `VALIDATE_AND_EXECUTE`, by this repo's real `.cljk` domain code and governor:
`domain-bridge.mts` runs `domain_bridge.cljk` on the kbb SCI engine (`KBB_HOME`, set by the
`awai-ci-clj24` image) with `domain-bridge.nbb.edn` (no `:deps`, so nothing is downloaded) and a
minimal child environment. A `deny` verdict, a missing `domainRequest`, or an unavailable engine
refuses fail-closed; an `escalate` verdict is recorded as `escalated-human-review`. Receipts carry
the verdict's domain, decision and sha256 digest. `domain-bridge.test.mts` asserts a permit case and
governor refusals for every routed action (`domain-fixtures.mts`).

Local run: `KBB_HOME=<kotoba-lang/kotoba checkout> pnpm run check` (the engine is resolved at
`$KBB_HOME/../org-babashka-nbb/cli.js`, or set `KBB_ENGINE`).
