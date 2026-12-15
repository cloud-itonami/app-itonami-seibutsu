import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestObservation {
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
      nullable: true;
      type: 'timestamp';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    locationName: {
      displayName: 'LocationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxonId: {
      displayName: 'TaxonId';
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
   * Records a field observation linked to a specific taxon and location.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly latitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly locationName: ActionParam.PrimitiveType<'string'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxonId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a field observation linked to a specific taxon and location.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a field observation linked to a specific taxon and location.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"double">} [latitude]
 * @param {ActionParam.PrimitiveType<"string">} locationName
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"string">} taxonId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestObservation extends ActionDefinition<ingestObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestObservation';
    description: 'Records a field observation linked to a specific taxon and location.';
    displayName: 'Ingest Observation';
    modifiedEntities: {
      Observation: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestObservation.ParamsDefinition;
    rid: 'ri.action.ingest-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-observation';

    signatures: ingestObservation.Signatures;
  };
  apiName: 'ingestObservation';
  type: 'action';
  unsanitizedApiName: 'ingest-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestObservation: ingestObservation = {
  apiName: 'ingestObservation',
  type: 'action',
  unsanitizedApiName: 'ingest-observation',
  osdkMetadata: $osdkMetadata,
};
