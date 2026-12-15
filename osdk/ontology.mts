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
  description: "Common governed interface for cloud-itonami/app-itonami-giemon-factory under ADR-2608130100 and ADR-0093.",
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

export const objConstructionOrder = defineObject({
  apiName: "ConstructionOrder",
  displayName: "Construction Order",
  pluralDisplayName: "Construction Orders",
  description: "A sequenced construction plan that defines the 4D build order for revealing factory elements in the correct sequence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderSequence: int(),
    phaseLabel: str(),
    isApproved: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClashGeometry = defineObject({
  apiName: "ClashGeometry",
  displayName: "Clash Geometry",
  pluralDisplayName: "Clash Geometrys",
  description: "A geometric representation of potential physical interference between factory elements, used to detect collisions during construction and operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clearanceDistance: dbl(),
    severityLevel: str(),
    isResolved: bool(),
    detectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalRobot = defineObject({
  apiName: "PhysicalRobot",
  displayName: "Physical Robot",
  pluralDisplayName: "Physical Robots",
  description: "A physical robot entity on the factory floor, such as an arm6 work-cell or a 4-DOF AGV cart, with kinematic and operational properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotType: str(),
    degreesOfFreedom: int(),
    isOperational: bool(),
    lastCalibratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFactoryElement = defineObject({
  apiName: "FactoryElement",
  displayName: "Factory Element",
  pluralDisplayName: "Factory Elements",
  description: "A physical element within the Giemon Factory scene, including walls, columns, machines, and structural components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    elementCategory: str(),
    boundingVolume: dbl(),
    isLoadBearing: bool(),
    installedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyDecision = defineObject({
  apiName: "SafetyDecision",
  displayName: "Safety Decision",
  pluralDisplayName: "Safety Decisions",
  description: "A bounded construction-order safety decision record that evaluates whether a proposed construction sequence is safe to execute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    riskScore: dbl(),
    isFinalized: bool(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A hand-authored scene definition for the Giemon Factory, referencing the source scene geometry and element inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneId: str(),
    elementCount: int(),
    isPlaybackReady: bool(),
    authoredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsElement = defineLink({
  apiName: "orderContainsElement",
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

export const linkClashInvolvesElements = defineLink({
  apiName: "clashInvolvesElements",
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
      apiName: "clashRecords",
      displayName: "clashRecords",
      pluralDisplayName: "clashRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotOperatesInScene = defineLink({
  apiName: "robotOperatesInScene",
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

export const linkDecisionEvaluatesOrder = defineLink({
  apiName: "decisionEvaluatesOrder",
  one: {
    object: objSafetyDecision,
    metadata: {
      apiName: "evaluatedOrders",
      displayName: "evaluatedOrders",
      pluralDisplayName: "evaluatedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionOrder,
    metadata: {
      apiName: "safetyDecisions",
      displayName: "safetyDecisions",
      pluralDisplayName: "safetyDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClashAffectsRobotPath = defineLink({
  apiName: "clashAffectsRobotPath",
  one: {
    object: objClashGeometry,
    metadata: {
      apiName: "affectedRobots",
      displayName: "affectedRobots",
      pluralDisplayName: "affectedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalRobot,
    metadata: {
      apiName: "clashRecords",
      displayName: "clashRecords",
      pluralDisplayName: "clashRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveConstructionOrder = defineCreateObjectAction({
  objectType: objConstructionOrder,
  apiName: "approve-construction-order",
  displayName: "Approve Construction Order",
  description: "Marks a construction order entry as approved for execution, enabling the next phase of the 4D build sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderSequence: reqInt(),
    phaseLabel: reqStr(),
    isApproved: reqBool(),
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
  description: "Marks a detected clash as resolved after design adjustment or re-routing has been applied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clearanceDistance: reqDbl(),
    severityLevel: reqStr(),
    isResolved: reqBool(),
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
  description: "Records a calibration event for a physical robot, updating its lastCalibratedAt timestamp and resetting operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotType: reqStr(),
    degreesOfFreedom: reqInt(),
    isOperational: reqBool(),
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
  description: "Finalizes a safety decision record, locking in the outcome and preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    riskScore: reqDbl(),
    isFinalized: reqBool(),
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
  description: "Records the installation of a factory element during construction, updating the installedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    elementCategory: reqStr(),
    boundingVolume: reqDbl(),
    isLoadBearing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
