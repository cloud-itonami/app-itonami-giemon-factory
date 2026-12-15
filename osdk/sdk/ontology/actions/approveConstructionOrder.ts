import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveConstructionOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderSequence: {
      displayName: 'OrderSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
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
   * Marks a construction order entry as approved for execution, enabling the next phase of the 4D build sequence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderSequence: ActionParam.PrimitiveType<'integer'>;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a construction order entry as approved for execution, enabling the next phase of the 4D build sequence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveConstructionOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveConstructionOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a construction order entry as approved for execution, enabling the next phase of the 4D build sequence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} orderSequence
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveConstructionOrder extends ActionDefinition<approveConstructionOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveConstructionOrder';
    description: 'Marks a construction order entry as approved for execution, enabling the next phase of the 4D build sequence.';
    displayName: 'Approve Construction Order';
    modifiedEntities: {
      ConstructionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveConstructionOrder.ParamsDefinition;
    rid: 'ri.action.approve-construction-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-construction-order';

    signatures: approveConstructionOrder.Signatures;
  };
  apiName: 'approveConstructionOrder';
  type: 'action';
  unsanitizedApiName: 'approve-construction-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveConstructionOrder: approveConstructionOrder = {
  apiName: 'approveConstructionOrder',
  type: 'action',
  unsanitizedApiName: 'approve-construction-order',
  osdkMetadata: $osdkMetadata,
};
