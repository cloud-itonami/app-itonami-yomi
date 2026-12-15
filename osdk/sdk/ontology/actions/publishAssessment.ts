import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentText: {
      displayName: 'AssessmentText';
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
    credibilityScore: {
      displayName: 'CredibilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorityScore: {
      displayName: 'PriorityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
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
   * Autonomously publish a synthesized assessment to the feed, gated by credibility, priority, and catastrophe-veto checks.
   */
  export interface Params {
    readonly assessmentText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credibilityScore: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorityScore: ActionParam.PrimitiveType<'double'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Autonomously publish a synthesized assessment to the feed, gated by credibility, priority, and catastrophe-veto checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Autonomously publish a synthesized assessment to the feed, gated by credibility, priority, and catastrophe-veto checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} credibilityScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"double">} priorityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAssessment extends ActionDefinition<publishAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAssessment';
    description: 'Autonomously publish a synthesized assessment to the feed, gated by credibility, priority, and catastrophe-veto checks.';
    displayName: 'Publish Assessment';
    modifiedEntities: {
      IntelAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAssessment.ParamsDefinition;
    rid: 'ri.action.publish-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-assessment';

    signatures: publishAssessment.Signatures;
  };
  apiName: 'publishAssessment';
  type: 'action';
  unsanitizedApiName: 'publish-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAssessment: publishAssessment = {
  apiName: 'publishAssessment',
  type: 'action',
  unsanitizedApiName: 'publish-assessment',
  osdkMetadata: $osdkMetadata,
};
