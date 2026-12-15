import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewTravelRuleCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beneficiaryVasp: {
      displayName: 'BeneficiaryVasp';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originatorVasp: {
      displayName: 'OriginatorVasp';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transferAmount: {
      displayName: 'TransferAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a Travel Rule compliance record as reviewed and sets the isCompliant flag based on FATF cross-border transfer requirements.
   */
  export interface Params {
    readonly beneficiaryVasp: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originatorVasp: ActionParam.PrimitiveType<'string'>;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transferAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Travel Rule compliance record as reviewed and sets the isCompliant flag based on FATF cross-border transfer requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewTravelRuleCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewTravelRuleCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Travel Rule compliance record as reviewed and sets the isCompliant flag based on FATF cross-border transfer requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beneficiaryVasp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} originatorVasp
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"double">} transferAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewTravelRuleCompliance extends ActionDefinition<reviewTravelRuleCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewTravelRuleCompliance';
    description: 'Marks a Travel Rule compliance record as reviewed and sets the isCompliant flag based on FATF cross-border transfer requirements.';
    displayName: 'Review Travel Rule Compliance';
    modifiedEntities: {
      TravelRuleCompliance: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewTravelRuleCompliance.ParamsDefinition;
    rid: 'ri.action.review-travel-rule-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-travel-rule-compliance';

    signatures: reviewTravelRuleCompliance.Signatures;
  };
  apiName: 'reviewTravelRuleCompliance';
  type: 'action';
  unsanitizedApiName: 'review-travel-rule-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewTravelRuleCompliance: reviewTravelRuleCompliance = {
  apiName: 'reviewTravelRuleCompliance',
  type: 'action',
  unsanitizedApiName: 'review-travel-rule-compliance',
  osdkMetadata: $osdkMetadata,
};
