import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace installFactoryElement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundingVolumeX: {
      displayName: 'BoundingVolumeX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    boundingVolumeY: {
      displayName: 'BoundingVolumeY';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    boundingVolumeZ: {
      displayName: 'BoundingVolumeZ';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    elementCategory: {
      displayName: 'ElementCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    elementName: {
      displayName: 'ElementName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    installTimestamp: {
      displayName: 'InstallTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Marks a factory element as installed by setting installTimestamp and linking it to its parent construction order.
   */
  export interface Params {
    readonly boundingVolumeX: ActionParam.PrimitiveType<'double'>;

    readonly boundingVolumeY?: ActionParam.PrimitiveType<'double'> | null;

    readonly boundingVolumeZ?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elementCategory: ActionParam.PrimitiveType<'string'>;

    readonly elementName: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a factory element as installed by setting installTimestamp and linking it to its parent construction order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: installFactoryElement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<installFactoryElement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a factory element as installed by setting installTimestamp and linking it to its parent construction order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} boundingVolumeX
 * @param {ActionParam.PrimitiveType<"double">} [boundingVolumeY]
 * @param {ActionParam.PrimitiveType<"double">} [boundingVolumeZ]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} elementCategory
 * @param {ActionParam.PrimitiveType<"string">} elementName
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface installFactoryElement extends ActionDefinition<installFactoryElement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'installFactoryElement';
    description: 'Marks a factory element as installed by setting installTimestamp and linking it to its parent construction order.';
    displayName: 'Install Factory Element';
    modifiedEntities: {
      FactoryElement: {
        created: true;
        modified: false;
      };
    };
    parameters: installFactoryElement.ParamsDefinition;
    rid: 'ri.action.install-factory-element';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'install-factory-element';

    signatures: installFactoryElement.Signatures;
  };
  apiName: 'installFactoryElement';
  type: 'action';
  unsanitizedApiName: 'install-factory-element';
  osdkMetadata: typeof $osdkMetadata;
}

export const installFactoryElement: installFactoryElement = {
  apiName: 'installFactoryElement',
  type: 'action',
  unsanitizedApiName: 'install-factory-element',
  osdkMetadata: $osdkMetadata,
};
