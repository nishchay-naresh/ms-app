export interface FeatureFlag {
  id: number | string;
  flagKey: string;
  flagValue: string;
  active: boolean;
  description?: string;
  tenantId?: string;
  companyId?: string;
  createdBy?: string;
  createdAt?: string;
  lastModifiedBy?: string;
  lastModifiedAt?: string;
}

export interface CreateFeatureFlagRequest {
  flagKey: string;
  flagValue: string;
  description: string;
  active: boolean;
  tenantId: string;
  companyId: string;
  createdBy: string;
  createdAt: string;
  lastModifiedBy: string;
  lastModifiedAt: string;
}
