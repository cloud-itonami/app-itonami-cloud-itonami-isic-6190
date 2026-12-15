import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyBillingSuppression {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    suppressedAt: {
      displayName: 'SuppressedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suppressionReason: {
      displayName: 'SuppressionReason';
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
   * Apply a suppression to a billing record based on governance rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly suppressedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly suppressionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a suppression to a billing record based on governance rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyBillingSuppression.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyBillingSuppression.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a suppression to a billing record based on governance rules.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} suppressedAt
 * @param {ActionParam.PrimitiveType<"string">} suppressionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyBillingSuppression extends ActionDefinition<applyBillingSuppression.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyBillingSuppression';
    description: 'Apply a suppression to a billing record based on governance rules.';
    displayName: 'Apply Billing Suppression';
    modifiedEntities: {
      BillingRecordSuppression: {
        created: true;
        modified: false;
      };
    };
    parameters: applyBillingSuppression.ParamsDefinition;
    rid: 'ri.action.apply-billing-suppression';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-billing-suppression';

    signatures: applyBillingSuppression.Signatures;
  };
  apiName: 'applyBillingSuppression';
  type: 'action';
  unsanitizedApiName: 'apply-billing-suppression';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyBillingSuppression: applyBillingSuppression = {
  apiName: 'applyBillingSuppression',
  type: 'action',
  unsanitizedApiName: 'apply-billing-suppression',
  osdkMetadata: $osdkMetadata,
};
