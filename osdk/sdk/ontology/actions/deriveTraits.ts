import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveTraits {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedAt: {
      displayName: 'DerivedAt';
      multiplicity: false;
      nullable: true;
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
    heightRangeMaxCm: {
      displayName: 'HeightRangeMaxCm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    heightRangeMinCm: {
      displayName: 'HeightRangeMinCm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    taxonId: {
      displayName: 'TaxonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    traitName: {
      displayName: 'TraitName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    traitValue: {
      displayName: 'TraitValue';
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
   * Derives and records morphological or ecological traits for a given taxon.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightRangeMaxCm?: ActionParam.PrimitiveType<'double'> | null;

    readonly heightRangeMinCm?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taxonId: ActionParam.PrimitiveType<'string'>;

    readonly traitName: ActionParam.PrimitiveType<'string'>;

    readonly traitValue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives and records morphological or ecological traits for a given taxon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveTraits.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveTraits.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives and records morphological or ecological traits for a given taxon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [derivedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [heightRangeMaxCm]
 * @param {ActionParam.PrimitiveType<"double">} [heightRangeMinCm]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} taxonId
 * @param {ActionParam.PrimitiveType<"string">} traitName
 * @param {ActionParam.PrimitiveType<"string">} traitValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveTraits extends ActionDefinition<deriveTraits.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveTraits';
    description: 'Derives and records morphological or ecological traits for a given taxon.';
    displayName: 'Derive Traits';
    modifiedEntities: {
      Trait: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveTraits.ParamsDefinition;
    rid: 'ri.action.derive-traits';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-traits';

    signatures: deriveTraits.Signatures;
  };
  apiName: 'deriveTraits';
  type: 'action';
  unsanitizedApiName: 'derive-traits';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveTraits: deriveTraits = {
  apiName: 'deriveTraits',
  type: 'action',
  unsanitizedApiName: 'derive-traits',
  osdkMetadata: $osdkMetadata,
};
