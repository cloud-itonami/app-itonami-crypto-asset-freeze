import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWalletTrace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainIdentifier: {
      displayName: 'ChainIdentifier';
      multiplicity: false;
      nullable: false;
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
    totalValueUsd: {
      displayName: 'TotalValueUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    tracedAt: {
      displayName: 'TracedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    traceDepth: {
      displayName: 'TraceDepth';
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
    walletAddress: {
      displayName: 'WalletAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an on-chain forensic tracing record to a freeze request, capturing wallet address, chain, trace depth, and estimated value.
   */
  export interface Params {
    readonly chainIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalValueUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly tracedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly traceDepth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletAddress: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an on-chain forensic tracing record to a freeze request, capturing wallet address, chain, trace depth, and estimated value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWalletTrace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWalletTrace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an on-chain forensic tracing record to a freeze request, capturing wallet address, chain, trace depth, and estimated value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chainIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [totalValueUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [tracedAt]
 * @param {ActionParam.PrimitiveType<"integer">} traceDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletAddress
 */
export interface recordWalletTrace extends ActionDefinition<recordWalletTrace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWalletTrace';
    description: 'Appends an on-chain forensic tracing record to a freeze request, capturing wallet address, chain, trace depth, and estimated value.';
    displayName: 'Record Wallet Trace';
    modifiedEntities: {
      WalletTrace: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWalletTrace.ParamsDefinition;
    rid: 'ri.action.record-wallet-trace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-wallet-trace';

    signatures: recordWalletTrace.Signatures;
  };
  apiName: 'recordWalletTrace';
  type: 'action';
  unsanitizedApiName: 'record-wallet-trace';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWalletTrace: recordWalletTrace = {
  apiName: 'recordWalletTrace',
  type: 'action',
  unsanitizedApiName: 'record-wallet-trace',
  osdkMetadata: $osdkMetadata,
};
