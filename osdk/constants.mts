export const REPO_FULL_NAME = "cloud-itonami/app-itonami-crypto-asset-freeze" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-crypto-asset-freeze-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cryptoassetfreeze" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCryptoAssetFreeze" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crypto Asset Freeze Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for law-enforcement-restricted blockchain asset-freeze coordination: incident intake, court-order binding, per-exchange freeze requests, wallet-trace records, and FATF Travel Rule compliance" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crypto-asset-freeze-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FreezeIncident": "entityId",
  "CourtOrder": "entityId",
  "FreezeRequest": "entityId",
  "WalletTrace": "entityId",
  "TravelRuleCompliance": "entityId",
  "LeAgency": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-freeze-incident": {
    "objectType": "FreezeIncident",
    "primaryKey": "entityId"
  },
  "submit-exchange-freeze-request": {
    "objectType": "FreezeRequest",
    "primaryKey": "entityId"
  },
  "record-wallet-trace": {
    "objectType": "WalletTrace",
    "primaryKey": "entityId"
  },
  "review-travel-rule-compliance": {
    "objectType": "TravelRuleCompliance",
    "primaryKey": "entityId"
  },
  "register-le-agency": {
    "objectType": "LeAgency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
