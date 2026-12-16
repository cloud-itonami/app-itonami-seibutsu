import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshCoverageSummary {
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
    isStale: {
      displayName: 'IsStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRefreshedAt: {
      displayName: 'LastRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    totalObservations: {
      displayName: 'TotalObservations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalTaxa: {
      displayName: 'TotalTaxa';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalTraits: {
      displayName: 'TotalTraits';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Recomputes aggregate counts of taxa, traits, and observations across the catalog.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalObservations: ActionParam.PrimitiveType<'integer'>;

    readonly totalTaxa: ActionParam.PrimitiveType<'integer'>;

    readonly totalTraits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes aggregate counts of taxa, traits, and observations across the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshCoverageSummary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshCoverageSummary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes aggregate counts of taxa, traits, and observations across the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} totalObservations
 * @param {ActionParam.PrimitiveType<"integer">} totalTaxa
 * @param {ActionParam.PrimitiveType<"integer">} totalTraits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshCoverageSummary extends ActionDefinition<refreshCoverageSummary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshCoverageSummary';
    description: 'Recomputes aggregate counts of taxa, traits, and observations across the catalog.';
    displayName: 'Refresh Coverage Summary';
    modifiedEntities: {
      CoverageSummary: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshCoverageSummary.ParamsDefinition;
    rid: 'ri.action.refresh-coverage-summary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-coverage-summary';

    signatures: refreshCoverageSummary.Signatures;
  };
  apiName: 'refreshCoverageSummary';
  type: 'action';
  unsanitizedApiName: 'refresh-coverage-summary';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshCoverageSummary: refreshCoverageSummary = {
  apiName: 'refreshCoverageSummary',
  type: 'action',
  unsanitizedApiName: 'refresh-coverage-summary',
  osdkMetadata: $osdkMetadata,
};
