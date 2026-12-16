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

export const objConstructionOrder = defineObject({
  apiName: "ConstructionOrder",
  displayName: "Construction Order",
  pluralDisplayName: "Construction Orders",
  description: "A sequenced construction order defining the build sequence of factory elements, governed by safety-decision admission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderSequence: int(),
    isApproved: bool(),
    statusLabel: str(),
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

export const objFactoryElement = defineObject({
  apiName: "FactoryElement",
  displayName: "Factory Element",
  pluralDisplayName: "Factory Elements",
  description: "A physical or logical element within the Giemon Factory scene, such as a machine, wall, column, or AGV path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    elementName: str(),
    elementCategory: str(),
    boundingVolumeX: dbl(),
    boundingVolumeY: dbl(),
    boundingVolumeZ: dbl(),
    installTimestamp: ts(),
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

export const objClashGeometry = defineObject({
  apiName: "ClashGeometry",
  displayName: "Clash Geometry",
  pluralDisplayName: "Clash Geometrys",
  description: "A detected geometric clash between two factory elements, resolved through safety decision workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clashSeverity: str(),
    overlapVolume: dbl(),
    isResolved: bool(),
    detectionTimestamp: ts(),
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

export const objPhysicalRobot = defineObject({
  apiName: "PhysicalRobot",
  displayName: "Physical Robot",
  pluralDisplayName: "Physical Robots",
  description: "A physical robot unit (arm6 work-cell or 4-DOF AGV cart) tracked in the factory digital twin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotType: str(),
    degreesOfFreedom: int(),
    calibrationStatus: str(),
    lastCalibratedAt: ts(),
    isOperational: bool(),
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

export const objSafetyDecision = defineObject({
  apiName: "SafetyDecision",
  displayName: "Safety Decision",
  pluralDisplayName: "Safety Decisions",
  description: "A bounded safety decision record governing whether a construction order or clash resolution may proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decisionTimestamp: ts(),
    decisionDigest: str(),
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

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A top-level scene definition referencing the giemon-factory-r0 scene and its construction-order playback configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneId: str(),
    playbackMode: str(),
    elementCount: int(),
    lastUpdated: ts(),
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

export const linkConstructionOrderContainsElement = defineLink({
  apiName: "constructionOrderContainsElement",
  one: {
    object: objConstructionOrder,
    metadata: {
      apiName: "factoryElements",
      displayName: "factoryElements",
      pluralDisplayName: "factoryElements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryElement,
    metadata: {
      apiName: "constructionOrders",
      displayName: "constructionOrders",
      pluralDisplayName: "constructionOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClashGeometryInvolvesElement = defineLink({
  apiName: "clashGeometryInvolvesElement",
  one: {
    object: objClashGeometry,
    metadata: {
      apiName: "involvedElements",
      displayName: "involvedElements",
      pluralDisplayName: "involvedElements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryElement,
    metadata: {
      apiName: "clashGeometries",
      displayName: "clashGeometries",
      pluralDisplayName: "clashGeometries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyDecisionGovernsOrder = defineLink({
  apiName: "safetyDecisionGovernsOrder",
  one: {
    object: objSafetyDecision,
    metadata: {
      apiName: "governedOrders",
      displayName: "governedOrders",
      pluralDisplayName: "governedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionOrder,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhysicalRobotOperatesInScene = defineLink({
  apiName: "physicalRobotOperatesInScene",
  one: {
    object: objPhysicalRobot,
    metadata: {
      apiName: "sceneDefinitions",
      displayName: "sceneDefinitions",
      pluralDisplayName: "sceneDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "operatingRobots",
      displayName: "operatingRobots",
      pluralDisplayName: "operatingRobots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneDefinitionContainsElement = defineLink({
  apiName: "sceneDefinitionContainsElement",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "factoryElements",
      displayName: "factoryElements",
      pluralDisplayName: "factoryElements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryElement,
    metadata: {
      apiName: "sceneDefinitions",
      displayName: "sceneDefinitions",
      pluralDisplayName: "sceneDefinitions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "giemonFactoryConstructionSafetyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "giemonFactoryConstructionSafetyGovernedRecords",
      displayName: "giemonFactoryConstructionSafetyGovernedRecords",
      pluralDisplayName: "giemonFactoryConstructionSafetyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionOrder,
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
  apiName: "giemonFactoryConstructionSafetyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "giemonFactoryConstructionSafetyDomainItems",
      displayName: "giemonFactoryConstructionSafetyDomainItems",
      pluralDisplayName: "giemonFactoryConstructionSafetyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveConstructionOrder = defineCreateObjectAction({
  objectType: objConstructionOrder,
  apiName: "approve-construction-order",
  displayName: "Approve Construction Order",
  description: "Approves a construction order by setting isApproved to true, requiring a linked SafetyDecision with outcome 'approved'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderSequence: reqInt(),
    isApproved: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibratePhysicalRobot = defineCreateObjectAction({
  objectType: objPhysicalRobot,
  apiName: "calibrate-physical-robot",
  displayName: "Calibrate Physical Robot",
  description: "Records a successful calibration by updating calibrationStatus to 'calibrated' and setting lastCalibratedAt to the current timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotType: reqStr(),
    degreesOfFreedom: reqInt(),
    calibrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSafetyDecision = defineCreateObjectAction({
  objectType: objSafetyDecision,
  apiName: "finalize-safety-decision",
  displayName: "Finalize Safety Decision",
  description: "Finalizes a safety decision by locking the decisionOutcome, computing the decisionDigest, and setting the decisionTimestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decisionTimestamp: reqTs(),
    decisionDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInstallFactoryElement = defineCreateObjectAction({
  objectType: objFactoryElement,
  apiName: "install-factory-element",
  displayName: "Install Factory Element",
  description: "Marks a factory element as installed by setting installTimestamp and linking it to its parent construction order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    elementName: reqStr(),
    elementCategory: reqStr(),
    boundingVolumeX: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveClashGeometry = defineCreateObjectAction({
  objectType: objClashGeometry,
  apiName: "resolve-clash-geometry",
  displayName: "Resolve Clash Geometry",
  description: "Resolves a detected clash by setting isResolved to true and recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clashSeverity: reqStr(),
    overlapVolume: reqDbl(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
