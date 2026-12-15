import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveClashGeometry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearanceDistance: {
      displayName: 'ClearanceDistance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a detected clash as resolved after design adjustment or re-routing has been applied.
   */
  export interface Params {
    readonly clearanceDistance: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a detected clash as resolved after design adjustment or re-routing has been applied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveClashGeometry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveClashGeometry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a detected clash as resolved after design adjustment or re-routing has been applied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} clearanceDistance
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveClashGeometry extends ActionDefinition<resolveClashGeometry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveClashGeometry';
    description: 'Marks a detected clash as resolved after design adjustment or re-routing has been applied.';
    displayName: 'Resolve Clash Geometry';
    modifiedEntities: {
      ClashGeometry: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveClashGeometry.ParamsDefinition;
    rid: 'ri.action.resolve-clash-geometry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-clash-geometry';

    signatures: resolveClashGeometry.Signatures;
  };
  apiName: 'resolveClashGeometry';
  type: 'action';
  unsanitizedApiName: 'resolve-clash-geometry';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveClashGeometry: resolveClashGeometry = {
  apiName: 'resolveClashGeometry',
  type: 'action',
  unsanitizedApiName: 'resolve-clash-geometry',
  osdkMetadata: $osdkMetadata,
};
