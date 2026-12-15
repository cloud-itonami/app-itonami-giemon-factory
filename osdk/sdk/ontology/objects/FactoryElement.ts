import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConstructionOrder } from './ConstructionOrder.js';
import type { ClashGeometry } from './ClashGeometry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FactoryElement {
  export type PropertyKeys =
    | 'boundingVolume'
    | 'createdAt'
    | 'egressPermitted'
    | 'elementCategory'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'installedAt'
    | 'isLoadBearing'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly clashRecords: $SingleLinkAccessor<ClashGeometry>;
    readonly constructionOrders: $SingleLinkAccessor<ConstructionOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundingVolume'
     */
    readonly boundingVolume: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ElementCategory'
     */
    readonly elementCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstalledAt'
     */
    readonly installedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLoadBearing'
     */
    readonly isLoadBearing: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FactoryElement, FactoryElement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FactoryElement.Props = keyof FactoryElement.Props,
  > = $Osdk.Instance<FactoryElement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FactoryElement.Props = keyof FactoryElement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FactoryElement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FactoryElement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FactoryElement.ObjectSet;
    props: FactoryElement.Props;
    linksType: FactoryElement.Links;
    strictProps: FactoryElement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FactoryElement';
    description: 'A physical element within the Giemon Factory scene, including walls, columns, machines, and structural components.';
    displayName: 'Factory Element';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      clashRecords: $ObjectMetadata.Link<ClashGeometry, false>;
      constructionOrders: $ObjectMetadata.Link<ConstructionOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundingVolume'
       */
      boundingVolume: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ElementCategory'
       */
      elementCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstalledAt'
       */
      installedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLoadBearing'
       */
      isLoadBearing: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FactoryElement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FactoryElement = {
  type: 'object',
  apiName: 'FactoryElement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FactoryElement',
  },
} satisfies FactoryElement & { internalDoNotUseMetadata: { rid: string } } as FactoryElement;
