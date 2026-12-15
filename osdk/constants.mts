export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6190" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-619-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.telecomaccess6190" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6190" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Telecommunications Access Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6190 telecom-operator activities covering line intake, identity verification, billing-dispute screening, number provisioning, and billing-record suppression." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/telecom-access-6190-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LineIntakeRequest": "entityId",
  "IdentityVerificationRecord": "entityId",
  "BillingDisputeCase": "entityId",
  "NumberProvisioningOrder": "entityId",
  "BillingRecordSuppression": "entityId",
  "TelecomOperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-line-intake": {
    "objectType": "LineIntakeRequest",
    "primaryKey": "entityId"
  },
  "complete-identity-verification": {
    "objectType": "IdentityVerificationRecord",
    "primaryKey": "entityId"
  },
  "resolve-billing-dispute": {
    "objectType": "BillingDisputeCase",
    "primaryKey": "entityId"
  },
  "execute-number-provisioning": {
    "objectType": "NumberProvisioningOrder",
    "primaryKey": "entityId"
  },
  "apply-billing-suppression": {
    "objectType": "BillingRecordSuppression",
    "primaryKey": "entityId"
  },
  "deactivate-operator-profile": {
    "objectType": "TelecomOperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
