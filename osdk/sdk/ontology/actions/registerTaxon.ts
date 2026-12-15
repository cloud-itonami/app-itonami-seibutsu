import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTaxon {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commonName: {
      displayName: 'CommonName';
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
    parentTaxonId: {
      displayName: 'ParentTaxonId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rank: {
      displayName: 'Rank';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scientificName: {
      displayName: 'ScientificName';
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
   * Registers a new taxonomic entry with a valid parent taxon reference.
   */
  export interface Params {
    readonly commonName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly parentTaxonId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rank: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scientificName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new taxonomic entry with a valid parent taxon reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTaxon.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTaxon.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new taxonomic entry with a valid parent taxon reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commonName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [parentTaxonId]
 * @param {ActionParam.PrimitiveType<"string">} rank
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} scientificName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTaxon extends ActionDefinition<registerTaxon.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTaxon';
    description: 'Registers a new taxonomic entry with a valid parent taxon reference.';
    displayName: 'Register Taxon';
    modifiedEntities: {
      Taxon: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTaxon.ParamsDefinition;
    rid: 'ri.action.register-taxon';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-taxon';

    signatures: registerTaxon.Signatures;
  };
  apiName: 'registerTaxon';
  type: 'action';
  unsanitizedApiName: 'register-taxon';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTaxon: registerTaxon = {
  apiName: 'registerTaxon',
  type: 'action',
  unsanitizedApiName: 'register-taxon',
  osdkMetadata: $osdkMetadata,
};
