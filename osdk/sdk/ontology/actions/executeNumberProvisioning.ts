import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeNumberProvisioning {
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
    numberRangeEnd: {
      displayName: 'NumberRangeEnd';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    numberRangeStart: {
      displayName: 'NumberRangeStart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    provisionedCount: {
      displayName: 'ProvisionedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Provision numbers within the specified range for an order.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly numberRangeEnd: ActionParam.PrimitiveType<'string'>;

    readonly numberRangeStart: ActionParam.PrimitiveType<'string'>;

    readonly provisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly provisionedCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provision numbers within the specified range for an order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeNumberProvisioning.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeNumberProvisioning.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provision numbers within the specified range for an order.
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
 * @param {ActionParam.PrimitiveType<"string">} numberRangeEnd
 * @param {ActionParam.PrimitiveType<"string">} numberRangeStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [provisionedAt]
 * @param {ActionParam.PrimitiveType<"integer">} provisionedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeNumberProvisioning extends ActionDefinition<executeNumberProvisioning.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeNumberProvisioning';
    description: 'Provision numbers within the specified range for an order.';
    displayName: 'Execute Number Provisioning';
    modifiedEntities: {
      NumberProvisioningOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: executeNumberProvisioning.ParamsDefinition;
    rid: 'ri.action.execute-number-provisioning';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-number-provisioning';

    signatures: executeNumberProvisioning.Signatures;
  };
  apiName: 'executeNumberProvisioning';
  type: 'action';
  unsanitizedApiName: 'execute-number-provisioning';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeNumberProvisioning: executeNumberProvisioning = {
  apiName: 'executeNumberProvisioning',
  type: 'action',
  unsanitizedApiName: 'execute-number-provisioning',
  osdkMetadata: $osdkMetadata,
};
