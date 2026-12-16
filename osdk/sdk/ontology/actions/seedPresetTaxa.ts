import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seedPresetTaxa {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parentScientificName: {
      displayName: 'ParentScientificName';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scientificName: {
      displayName: 'ScientificName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    traitsJson: {
      displayName: 'TraitsJson';
      multiplicity: false;
      nullable: true;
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
   * Loads the kami-vegetation preset taxa (7 families and 4 phyla) into the catalog, skipping duplicates.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commonName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly parentScientificName?: ActionParam.PrimitiveType<'string'> | null;

    readonly rank: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scientificName: ActionParam.PrimitiveType<'string'>;

    readonly traitsJson?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Loads the kami-vegetation preset taxa (7 families and 4 phyla) into the catalog, skipping duplicates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seedPresetTaxa.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seedPresetTaxa.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Loads the kami-vegetation preset taxa (7 families and 4 phyla) into the catalog, skipping duplicates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} commonName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [parentScientificName]
 * @param {ActionParam.PrimitiveType<"string">} rank
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} scientificName
 * @param {ActionParam.PrimitiveType<"string">} [traitsJson]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedPresetTaxa extends ActionDefinition<seedPresetTaxa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedPresetTaxa';
    description: 'Loads the kami-vegetation preset taxa (7 families and 4 phyla) into the catalog, skipping duplicates.';
    displayName: 'Seed Preset Taxa';
    modifiedEntities: {
      PresetTaxon: {
        created: true;
        modified: false;
      };
    };
    parameters: seedPresetTaxa.ParamsDefinition;
    rid: 'ri.action.seed-preset-taxa';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seed-preset-taxa';

    signatures: seedPresetTaxa.Signatures;
  };
  apiName: 'seedPresetTaxa';
  type: 'action';
  unsanitizedApiName: 'seed-preset-taxa';
  osdkMetadata: typeof $osdkMetadata;
}

export const seedPresetTaxa: seedPresetTaxa = {
  apiName: 'seedPresetTaxa',
  type: 'action',
  unsanitizedApiName: 'seed-preset-taxa',
  osdkMetadata: $osdkMetadata,
};
