import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestMirrorEntry {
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rawText: {
      displayName: 'RawText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceMirrorId: {
      displayName: 'SourceMirrorId';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Capture a raw news item from a Kawaraban mirror into the internal Intel buffer, never writing to the public Datom log.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rawText: ActionParam.PrimitiveType<'string'>;

    readonly sourceMirrorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture a raw news item from a Kawaraban mirror into the internal Intel buffer, never writing to the public Datom log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestMirrorEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestMirrorEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture a raw news item from a Kawaraban mirror into the internal Intel buffer, never writing to the public Datom log.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"string">} rawText
 * @param {ActionParam.PrimitiveType<"string">} sourceMirrorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wordCount]
 */
export interface ingestMirrorEntry extends ActionDefinition<ingestMirrorEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestMirrorEntry';
    description: 'Capture a raw news item from a Kawaraban mirror into the internal Intel buffer, never writing to the public Datom log.';
    displayName: 'Ingest Mirror Entry';
    modifiedEntities: {
      IntelBufferEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestMirrorEntry.ParamsDefinition;
    rid: 'ri.action.ingest-mirror-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-mirror-entry';

    signatures: ingestMirrorEntry.Signatures;
  };
  apiName: 'ingestMirrorEntry';
  type: 'action';
  unsanitizedApiName: 'ingest-mirror-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestMirrorEntry: ingestMirrorEntry = {
  apiName: 'ingestMirrorEntry',
  type: 'action',
  unsanitizedApiName: 'ingest-mirror-entry',
  osdkMetadata: $osdkMetadata,
};
