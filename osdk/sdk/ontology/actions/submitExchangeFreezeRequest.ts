import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitExchangeFreezeRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledgedAt: {
      displayName: 'AcknowledgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exchangeIdentifier: {
      displayName: 'ExchangeIdentifier';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestedAt: {
      displayName: 'RequestedAt';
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
    walletAddresses: {
      displayName: 'WalletAddresses';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a per-exchange freeze request under an existing freeze incident, specifying target wallet addresses and exchange identifier.
   */
  export interface Params {
    readonly acknowledgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exchangeIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletAddresses: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a per-exchange freeze request under an existing freeze incident, specifying target wallet addresses and exchange identifier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitExchangeFreezeRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitExchangeFreezeRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a per-exchange freeze request under an existing freeze incident, specifying target wallet addresses and exchange identifier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acknowledgedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} exchangeIdentifier
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletAddresses
 */
export interface submitExchangeFreezeRequest extends ActionDefinition<submitExchangeFreezeRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitExchangeFreezeRequest';
    description: 'Submits a per-exchange freeze request under an existing freeze incident, specifying target wallet addresses and exchange identifier.';
    displayName: 'Submit Exchange Freeze Request';
    modifiedEntities: {
      FreezeRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitExchangeFreezeRequest.ParamsDefinition;
    rid: 'ri.action.submit-exchange-freeze-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-exchange-freeze-request';

    signatures: submitExchangeFreezeRequest.Signatures;
  };
  apiName: 'submitExchangeFreezeRequest';
  type: 'action';
  unsanitizedApiName: 'submit-exchange-freeze-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitExchangeFreezeRequest: submitExchangeFreezeRequest = {
  apiName: 'submitExchangeFreezeRequest',
  type: 'action',
  unsanitizedApiName: 'submit-exchange-freeze-request',
  osdkMetadata: $osdkMetadata,
};
