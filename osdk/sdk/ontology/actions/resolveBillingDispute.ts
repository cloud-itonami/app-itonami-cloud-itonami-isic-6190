import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveBillingDispute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputeAmount: {
      displayName: 'DisputeAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disputeCategory: {
      displayName: 'DisputeCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Mark a billing dispute case as resolved and optionally trigger record suppression.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeAmount: ActionParam.PrimitiveType<'double'>;

    readonly disputeCategory: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a billing dispute case as resolved and optionally trigger record suppression.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveBillingDispute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveBillingDispute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a billing dispute case as resolved and optionally trigger record suppression.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} disputeAmount
 * @param {ActionParam.PrimitiveType<"string">} disputeCategory
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveBillingDispute extends ActionDefinition<resolveBillingDispute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveBillingDispute';
    description: 'Mark a billing dispute case as resolved and optionally trigger record suppression.';
    displayName: 'Resolve Billing Dispute';
    modifiedEntities: {
      BillingDisputeCase: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveBillingDispute.ParamsDefinition;
    rid: 'ri.action.resolve-billing-dispute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-billing-dispute';

    signatures: resolveBillingDispute.Signatures;
  };
  apiName: 'resolveBillingDispute';
  type: 'action';
  unsanitizedApiName: 'resolve-billing-dispute';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveBillingDispute: resolveBillingDispute = {
  apiName: 'resolveBillingDispute',
  type: 'action',
  unsanitizedApiName: 'resolve-billing-dispute',
  osdkMetadata: $osdkMetadata,
};
