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
    isSeeded: {
      displayName: 'IsSeeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentPresetId: {
      displayName: 'ParentPresetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    presetName: {
      displayName: 'PresetName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rank: {
      displayName: 'Rank';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Bulk-loads predefined taxa from the kami-vegetation preset into the catalog, skipping duplicates.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSeeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentPresetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly presetName: ActionParam.PrimitiveType<'string'>;

    readonly rank: ActionParam.PrimitiveType<'string'>;

    readonly scientificName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bulk-loads predefined taxa from the kami-vegetation preset into the catalog, skipping duplicates.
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
 * Bulk-loads predefined taxa from the kami-vegetation preset into the catalog, skipping duplicates.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isSeeded]
 * @param {ActionParam.PrimitiveType<"string">} [parentPresetId]
 * @param {ActionParam.PrimitiveType<"string">} presetName
 * @param {ActionParam.PrimitiveType<"string">} rank
 * @param {ActionParam.PrimitiveType<"string">} scientificName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedPresetTaxa extends ActionDefinition<seedPresetTaxa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedPresetTaxa';
    description: 'Bulk-loads predefined taxa from the kami-vegetation preset into the catalog, skipping duplicates.';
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
