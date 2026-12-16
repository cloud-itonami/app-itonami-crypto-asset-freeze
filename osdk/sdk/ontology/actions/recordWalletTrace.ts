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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isFlaggedForReview: {
      displayName: 'IsFlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    totalValueUsd: {
      displayName: 'TotalValueUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    tracedAt: {
      displayName: 'TracedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transactionCount: {
      displayName: 'TransactionCount';
      multiplicity: false;
      nullable: true;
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
   * Records an on-chain forensic trace linking a wallet address to transactions under investigation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalValueUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly tracedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly transactionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletAddress: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an on-chain forensic trace linking a wallet address to transactions under investigation.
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
 * Records an on-chain forensic trace linking a wallet address to transactions under investigation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chainIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedForReview]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [totalValueUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} tracedAt
 * @param {ActionParam.PrimitiveType<"integer">} [transactionCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletAddress
 */
export interface recordWalletTrace extends ActionDefinition<recordWalletTrace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWalletTrace';
    description: 'Records an on-chain forensic trace linking a wallet address to transactions under investigation.';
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
