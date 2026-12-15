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
    boundingVolume: {
      displayName: 'BoundingVolume';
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
    installedAt: {
      displayName: 'InstalledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isLoadBearing: {
      displayName: 'IsLoadBearing';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Records the installation of a factory element during construction, updating the installedAt timestamp.
   */
  export interface Params {
    readonly boundingVolume: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elementCategory: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isLoadBearing: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the installation of a factory element during construction, updating the installedAt timestamp.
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
 * Records the installation of a factory element during construction, updating the installedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} boundingVolume
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} elementCategory
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isLoadBearing
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface installFactoryElement extends ActionDefinition<installFactoryElement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'installFactoryElement';
    description: 'Records the installation of a factory element during construction, updating the installedAt timestamp.';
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
