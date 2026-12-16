<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-crypto-asset-freeze — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-crypto-asset-freeze-v1`
- **Display Name**: Crypto Asset Freeze Coordination
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cryptoAssetFreezeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cryptoAssetFreezeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FreezeIncident` (PK: `entityId`) — Top-level incident record opened by a law-enforcement agency to initiate a blockchain asset freeze investigation.
- `CourtOrder` (PK: `entityId`) — Judicial authorization record that binds a freeze incident to a specific court order CID.
- `FreezeRequest` (PK: `entityId`) — Per-exchange freeze request submitted to a specific exchange under a court order and incident.
- `WalletTrace` (PK: `entityId`) — On-chain forensic tracing record linking wallet addresses to transactions under investigation.
- `LeAgency` (PK: `entityId`) — Registered law-enforcement agency record with DID identity and jurisdictional scope.
- `TravelRuleCompliance` (PK: `entityId`) — FATF Travel Rule compliance assessment record for a specific transaction or exchange interaction.
