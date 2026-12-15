import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-crypto-asset-freeze under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFreezeIncident = defineObject({
  apiName: "FreezeIncident",
  displayName: "Freeze Incident",
  pluralDisplayName: "Freeze Incidents",
  description: "A law-enforcement incident record that initiates a blockchain asset-freeze investigation, bound to a court order and signed by an LE-agency DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentTitle: str(),
    courtOrderCid: str(),
    leAgencyDid: str(),
    harReference: str(),
    openedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCourtOrder = defineObject({
  apiName: "CourtOrder",
  displayName: "Court Order",
  pluralDisplayName: "Court Orders",
  description: "A judicial order authorizing blockchain asset freezes, referenced by one or more freeze incidents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCid: str(),
    issuingAuthority: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreezeRequest = defineObject({
  apiName: "FreezeRequest",
  displayName: "Freeze Request",
  pluralDisplayName: "Freeze Requests",
  description: "A per-exchange freeze request derived from a freeze incident, specifying which wallets to freeze and which exchange to act upon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exchangeIdentifier: str(),
    walletAddresses: str(),
    requestedAt: ts(),
    acknowledgedAt: ts(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalletTrace = defineObject({
  apiName: "WalletTrace",
  displayName: "Wallet Trace Record",
  pluralDisplayName: "Wallet Trace Records",
  description: "An on-chain forensic tracing record linking wallet addresses to transaction history relevant to a freeze incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    walletAddress: str(),
    chainIdentifier: str(),
    traceDepth: int(),
    totalValueUsd: dbl(),
    tracedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTravelRuleCompliance = defineObject({
  apiName: "TravelRuleCompliance",
  displayName: "Travel Rule Compliance Record",
  pluralDisplayName: "Travel Rule Compliance Records",
  description: "A FATF Travel Rule compliance record tracking whether a transaction meets cross-border transfer reporting requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originatorVasp: str(),
    beneficiaryVasp: str(),
    transferAmount: dbl(),
    isCompliant: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeAgency = defineObject({
  apiName: "LeAgency",
  displayName: "Law Enforcement Agency",
  pluralDisplayName: "Law Enforcement Agencys",
  description: "A registered law-enforcement agency with a DID identity, authorized to open freeze incidents and sign freeze requests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agencyName: str(),
    agencyDid: str(),
    jurisdiction: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentHasFreezeRequest = defineLink({
  apiName: "incidentHasFreezeRequest",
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
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFreezeRequestHasWalletTrace = defineLink({
  apiName: "freezeRequestHasWalletTrace",
  one: {
    object: objFreezeRequest,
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
      apiName: "freezeRequest",
      displayName: "freezeRequest",
      pluralDisplayName: "freezeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWalletTraceHasTravelRule = defineLink({
  apiName: "walletTraceHasTravelRule",
  one: {
    object: objWalletTrace,
    metadata: {
      apiName: "travelRuleRecords",
      displayName: "travelRuleRecords",
      pluralDisplayName: "travelRuleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelRuleCompliance,
    metadata: {
      apiName: "walletTrace",
      displayName: "walletTrace",
      pluralDisplayName: "walletTrace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeAgencyOpenedIncident = defineLink({
  apiName: "leAgencyOpenedIncident",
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
      apiName: "agency",
      displayName: "agency",
      pluralDisplayName: "agency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenFreezeIncident = defineCreateObjectAction({
  objectType: objFreezeIncident,
  apiName: "open-freeze-incident",
  displayName: "Open Freeze Incident",
  description: "Creates a new freeze incident record bound to a court order, requiring a caller DID with performer.role = law-enforcement and a valid HAR reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    courtOrderCid: reqStr(),
    leAgencyDid: reqStr(),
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
  description: "Submits a per-exchange freeze request under an existing freeze incident, specifying target wallet addresses and exchange identifier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exchangeIdentifier: reqStr(),
    walletAddresses: reqStr(),
    requestedAt: reqTs(),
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
  description: "Appends an on-chain forensic tracing record to a freeze request, capturing wallet address, chain, trace depth, and estimated value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    walletAddress: reqStr(),
    chainIdentifier: reqStr(),
    traceDepth: reqInt(),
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
  description: "Marks a Travel Rule compliance record as reviewed and sets the isCompliant flag based on FATF cross-border transfer requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originatorVasp: reqStr(),
    beneficiaryVasp: reqStr(),
    transferAmount: reqDbl(),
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
  description: "Registers a new law-enforcement agency with a DID identity, jurisdiction, and active status for freeze authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agencyName: reqStr(),
    agencyDid: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
