import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertStoreDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertedAt: {
      displayName: 'AssertedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomKey: {
      displayName: 'DatomKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomValue: {
      displayName: 'DatomValue';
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
    retracted: {
      displayName: 'Retracted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assert a new datom fact into the kotoba Datom log for internal state persistence.
   */
  export interface Params {
    readonly assertedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomKey: ActionParam.PrimitiveType<'string'>;

    readonly datomValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assert a new datom fact into the kotoba Datom log for internal state persistence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertStoreDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertStoreDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assert a new datom fact into the kotoba Datom log for internal state persistence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assertedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomKey
 * @param {ActionParam.PrimitiveType<"string">} datomValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [retracted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertStoreDatom extends ActionDefinition<assertStoreDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertStoreDatom';
    description: 'Assert a new datom fact into the kotoba Datom log for internal state persistence.';
    displayName: 'Assert Store Datom';
    modifiedEntities: {
      StoreDatomRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assertStoreDatom.ParamsDefinition;
    rid: 'ri.action.assert-store-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-store-datom';

    signatures: assertStoreDatom.Signatures;
  };
  apiName: 'assertStoreDatom';
  type: 'action';
  unsanitizedApiName: 'assert-store-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertStoreDatom: assertStoreDatom = {
  apiName: 'assertStoreDatom',
  type: 'action',
  unsanitizedApiName: 'assert-store-datom',
  osdkMetadata: $osdkMetadata,
};
