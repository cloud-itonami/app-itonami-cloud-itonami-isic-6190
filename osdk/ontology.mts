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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6190 under ADR-2608130100 and ADR-0093.",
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

export const objLineIntakeRequest = defineObject({
  apiName: "LineIntakeRequest",
  displayName: "Line Intake Request",
  pluralDisplayName: "Line Intake Requests",
  description: "A request to provision a new telecom line under ISIC 6190 activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestedServiceType: str(),
    submissionTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityVerificationRecord = defineObject({
  apiName: "IdentityVerificationRecord",
  displayName: "Identity Verification Record",
  pluralDisplayName: "Identity Verification Records",
  description: "Record of identity verification performed for a telecom subscriber.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationMethod: str(),
    verificationScore: dbl(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillingDisputeCase = defineObject({
  apiName: "BillingDisputeCase",
  displayName: "Billing Dispute Case",
  pluralDisplayName: "Billing Dispute Cases",
  description: "A case tracking a billing dispute raised by a telecom subscriber.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disputeAmount: dbl(),
    disputeCategory: str(),
    openedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNumberProvisioningOrder = defineObject({
  apiName: "NumberProvisioningOrder",
  displayName: "Number Provisioning Order",
  pluralDisplayName: "Number Provisioning Orders",
  description: "An order to provision a telephone number or number range.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    numberRangeStart: str(),
    numberRangeEnd: str(),
    provisionedCount: int(),
    provisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillingRecordSuppression = defineObject({
  apiName: "BillingRecordSuppression",
  displayName: "Billing Record Suppression",
  pluralDisplayName: "Billing Record Suppressions",
  description: "A suppression action applied to a billing record per governance rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suppressionReason: str(),
    suppressedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelecomOperatorProfile = defineObject({
  apiName: "TelecomOperatorProfile",
  displayName: "Telecom Operator Profile",
  pluralDisplayName: "Telecom Operator Profiles",
  description: "Profile of a qualified community telecom operator authorized to run ISIC 6190 activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseTier: str(),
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

export const linkIntakeRequestHasVerification = defineLink({
  apiName: "intakeRequestHasVerification",
  one: {
    object: objLineIntakeRequest,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityVerificationRecord,
    metadata: {
      apiName: "intakeRequest",
      displayName: "intakeRequest",
      pluralDisplayName: "intakeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationLinkedToDispute = defineLink({
  apiName: "verificationLinkedToDispute",
  one: {
    object: objIdentityVerificationRecord,
    metadata: {
      apiName: "disputeCases",
      displayName: "disputeCases",
      pluralDisplayName: "disputeCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillingDisputeCase,
    metadata: {
      apiName: "verificationRecord",
      displayName: "verificationRecord",
      pluralDisplayName: "verificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisputeTriggeredSuppression = defineLink({
  apiName: "disputeTriggeredSuppression",
  one: {
    object: objBillingDisputeCase,
    metadata: {
      apiName: "suppressions",
      displayName: "suppressions",
      pluralDisplayName: "suppressions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillingRecordSuppression,
    metadata: {
      apiName: "disputeCase",
      displayName: "disputeCase",
      pluralDisplayName: "disputeCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesProvisioning = defineLink({
  apiName: "operatorManagesProvisioning",
  one: {
    object: objTelecomOperatorProfile,
    metadata: {
      apiName: "provisioningOrders",
      displayName: "provisioningOrders",
      pluralDisplayName: "provisioningOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNumberProvisioningOrder,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOwnsIntakeRequests = defineLink({
  apiName: "operatorOwnsIntakeRequests",
  one: {
    object: objTelecomOperatorProfile,
    metadata: {
      apiName: "intakeRequests",
      displayName: "intakeRequests",
      pluralDisplayName: "intakeRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLineIntakeRequest,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveLineIntake = defineCreateObjectAction({
  objectType: objLineIntakeRequest,
  apiName: "approve-line-intake",
  displayName: "Approve Line Intake",
  description: "Approve a pending line intake request after identity verification passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestedServiceType: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteIdentityVerification = defineCreateObjectAction({
  objectType: objIdentityVerificationRecord,
  apiName: "complete-identity-verification",
  displayName: "Complete Identity Verification",
  description: "Mark an identity verification record as completed with a confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationMethod: reqStr(),
    verificationScore: reqDbl(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveBillingDispute = defineCreateObjectAction({
  objectType: objBillingDisputeCase,
  apiName: "resolve-billing-dispute",
  displayName: "Resolve Billing Dispute",
  description: "Mark a billing dispute case as resolved and optionally trigger record suppression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disputeAmount: reqDbl(),
    disputeCategory: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteNumberProvisioning = defineCreateObjectAction({
  objectType: objNumberProvisioningOrder,
  apiName: "execute-number-provisioning",
  displayName: "Execute Number Provisioning",
  description: "Provision numbers within the specified range for an order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    numberRangeStart: reqStr(),
    numberRangeEnd: reqStr(),
    provisionedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyBillingSuppression = defineCreateObjectAction({
  objectType: objBillingRecordSuppression,
  apiName: "apply-billing-suppression",
  displayName: "Apply Billing Suppression",
  description: "Apply a suppression to a billing record based on governance rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suppressionReason: reqStr(),
    suppressedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateOperatorProfile = defineCreateObjectAction({
  objectType: objTelecomOperatorProfile,
  apiName: "deactivate-operator-profile",
  displayName: "Deactivate Operator Profile",
  description: "Deactivate a telecom operator profile when license or compliance requirements are no longer met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseTier: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
