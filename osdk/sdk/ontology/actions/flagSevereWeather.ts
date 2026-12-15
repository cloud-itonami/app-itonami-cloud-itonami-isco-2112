import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSevereWeather {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRegion: {
      displayName: 'AffectedRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    alertLevel: {
      displayName: 'AlertLevel';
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
    hazardType: {
      displayName: 'HazardType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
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
   * Surface hazardous meteorological patterns and escalate for urgent human governance review.
   */
  export interface Params {
    readonly affectedRegion: ActionParam.PrimitiveType<'string'>;

    readonly alertLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardType: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Surface hazardous meteorological patterns and escalate for urgent human governance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSevereWeather.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSevereWeather.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Surface hazardous meteorological patterns and escalate for urgent human governance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedRegion
 * @param {ActionParam.PrimitiveType<"string">} alertLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardType
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSevereWeather extends ActionDefinition<flagSevereWeather.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSevereWeather';
    description: 'Surface hazardous meteorological patterns and escalate for urgent human governance review.';
    displayName: 'Flag Severe Weather Risk';
    modifiedEntities: {
      SevereWeatherAlert: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSevereWeather.ParamsDefinition;
    rid: 'ri.action.flag-severe-weather';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-severe-weather';

    signatures: flagSevereWeather.Signatures;
  };
  apiName: 'flagSevereWeather';
  type: 'action';
  unsanitizedApiName: 'flag-severe-weather';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSevereWeather: flagSevereWeather = {
  apiName: 'flagSevereWeather',
  type: 'action',
  unsanitizedApiName: 'flag-severe-weather',
  osdkMetadata: $osdkMetadata,
};
