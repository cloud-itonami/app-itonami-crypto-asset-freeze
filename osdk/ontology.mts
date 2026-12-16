import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFreezeIncident = defineObject({
  apiName: "FreezeIncident",
  displayName: "Freeze Incident",
  pluralDisplayName: "Freeze Incidents",
  description: "Top-level incident record opened by a law-enforcement agency to initiate a blockchain asset freeze investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    openedByAgencyDid: str(),
    harReference: str(),
    openedAt: ts(),
    status: str(),
    severityLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCourtOrder = defineObject({
  apiName: "CourtOrder",
  displayName: "Court Order",
  pluralDisplayName: "Court Orders",
  description: "Judicial authorization record that binds a freeze incident to a specific court order CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCid: str(),
    issuingCourt: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isValid: bool(),
    jurisdictionCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreezeRequest = defineObject({
  apiName: "FreezeRequest",
  displayName: "Freeze Request",
  pluralDisplayName: "Freeze Requests",
  description: "Per-exchange freeze request submitted to a specific exchange under a court order and incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exchangeIdentifier: str(),
    submittedAt: ts(),
    acknowledgedAt: ts(),
    requestStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalletTrace = defineObject({
  apiName: "WalletTrace",
  displayName: "Wallet Trace",
  pluralDisplayName: "Wallet Traces",
  description: "On-chain forensic tracing record linking wallet addresses to transactions under investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    walletAddress: str(),
    chainIdentifier: str(),
    tracedAt: ts(),
    transactionCount: int(),
    totalValueUsd: dbl(),
    isFlaggedForReview: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeAgency = defineObject({
  apiName: "LeAgency",
  displayName: "Law Enforcement Agency",
  pluralDisplayName: "Law Enforcement Agencys",
  description: "Registered law-enforcement agency record with DID identity and jurisdictional scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agencyDid: str(),
    agencyName: str(),
    registeredAt: ts(),
    jurisdictionScope: str(),
    isActive: bool(),
    certificationLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTravelRuleCompliance = defineObject({
  apiName: "TravelRuleCompliance",
  displayName: "Travel Rule Compliance",
  pluralDisplayName: "Travel Rule Compliances",
  description: "FATF Travel Rule compliance assessment record for a specific transaction or exchange interaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complianceStatus: str(),
    assessedAt: ts(),
    fatfGuidanceVersion: str(),
    violationCount: int(),
    remediationRequired: bool(),
    reviewerAgencyDid: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidentHasCourtOrder = defineLink({
  apiName: "incidentHasCourtOrder",
  one: {
    object: objFreezeIncident,
    metadata: {
      apiName: "courtOrders",
      displayName: "courtOrders",
      pluralDisplayName: "courtOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtOrder,
    metadata: {
      apiName: "incidentRecords",
      displayName: "incidentRecords",
      pluralDisplayName: "incidentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentHasFreezeRequests = defineLink({
  apiName: "incidentHasFreezeRequests",
  one: {
    object: objFreezeIncident,
    metadata: {
      apiName: "freezeRequests",
      displayName: "freezeRequests",
      pluralDisplayName: "freezeRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreezeRequest,
    metadata: {
      apiName: "incidentRecord",
      displayName: "incidentRecord",
      pluralDisplayName: "incidentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentHasWalletTraces = defineLink({
  apiName: "incidentHasWalletTraces",
  one: {
    object: objFreezeIncident,
    metadata: {
      apiName: "walletTraces",
      displayName: "walletTraces",
      pluralDisplayName: "walletTraces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletTrace,
    metadata: {
      apiName: "incidentRecord",
      displayName: "incidentRecord",
      pluralDisplayName: "incidentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFreezeRequestHasCompliance = defineLink({
  apiName: "freezeRequestHasCompliance",
  one: {
    object: objFreezeRequest,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelRuleCompliance,
    metadata: {
      apiName: "freezeRequest",
      displayName: "freezeRequest",
      pluralDisplayName: "freezeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgencyOpenedIncidents = defineLink({
  apiName: "agencyOpenedIncidents",
  one: {
    object: objLeAgency,
    metadata: {
      apiName: "openedIncidents",
      displayName: "openedIncidents",
      pluralDisplayName: "openedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreezeIncident,
    metadata: {
      apiName: "agencyRecord",
      displayName: "agencyRecord",
      pluralDisplayName: "agencyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cryptoAssetFreezeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cryptoAssetFreezeGovernedRecords",
      displayName: "cryptoAssetFreezeGovernedRecords",
      pluralDisplayName: "cryptoAssetFreezeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreezeIncident,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cryptoAssetFreezeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cryptoAssetFreezeDomainItems",
      displayName: "cryptoAssetFreezeDomainItems",
      pluralDisplayName: "cryptoAssetFreezeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreezeIncident,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenFreezeIncident = defineCreateObjectAction({
  objectType: objFreezeIncident,
  apiName: "open-freeze-incident",
  displayName: "Open Freeze Incident",
  description: "Creates a new freeze incident record under a law-enforcement agency DID with a per-incident HAR reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    openedByAgencyDid: reqStr(),
    harReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitExchangeFreezeRequest = defineCreateObjectAction({
  objectType: objFreezeRequest,
  apiName: "submit-exchange-freeze-request",
  displayName: "Submit Exchange Freeze Request",
  description: "Submits a freeze request to a specific exchange, binding it to a court order CID and incident.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exchangeIdentifier: reqStr(),
    submittedAt: reqTs(),
    acknowledgedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWalletTrace = defineCreateObjectAction({
  objectType: objWalletTrace,
  apiName: "record-wallet-trace",
  displayName: "Record Wallet Trace",
  description: "Records an on-chain forensic trace linking a wallet address to transactions under investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    walletAddress: reqStr(),
    chainIdentifier: reqStr(),
    tracedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLeAgency = defineCreateObjectAction({
  objectType: objLeAgency,
  apiName: "register-le-agency",
  displayName: "Register Law Enforcement Agency",
  description: "Registers a new law-enforcement agency with DID identity, jurisdictional scope, and certification level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agencyDid: reqStr(),
    agencyName: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewTravelRuleCompliance = defineCreateObjectAction({
  objectType: objTravelRuleCompliance,
  apiName: "review-travel-rule-compliance",
  displayName: "Review Travel Rule Compliance",
  description: "Performs or updates a FATF Travel Rule compliance assessment for a freeze request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complianceStatus: reqStr(),
    assessedAt: reqTs(),
    fatfGuidanceVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
