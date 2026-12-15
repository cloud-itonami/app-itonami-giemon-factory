import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibratePhysicalRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    degreesOfFreedom: {
      displayName: 'DegreesOfFreedom';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotType: {
      displayName: 'RobotType';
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
   * Records a calibration event for a physical robot, updating its lastCalibratedAt timestamp and resetting operational status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly degreesOfFreedom: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCalibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a calibration event for a physical robot, updating its lastCalibratedAt timestamp and resetting operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibratePhysicalRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibratePhysicalRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a calibration event for a physical robot, updating its lastCalibratedAt timestamp and resetting operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} degreesOfFreedom
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} robotType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibratePhysicalRobot extends ActionDefinition<calibratePhysicalRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibratePhysicalRobot';
    description: 'Records a calibration event for a physical robot, updating its lastCalibratedAt timestamp and resetting operational status.';
    displayName: 'Calibrate Physical Robot';
    modifiedEntities: {
      PhysicalRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibratePhysicalRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-physical-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-physical-robot';

    signatures: calibratePhysicalRobot.Signatures;
  };
  apiName: 'calibratePhysicalRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-physical-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibratePhysicalRobot: calibratePhysicalRobot = {
  apiName: 'calibratePhysicalRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-physical-robot',
  osdkMetadata: $osdkMetadata,
};
